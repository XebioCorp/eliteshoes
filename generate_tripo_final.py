import os
import requests
import time
import json
import glob
from concurrent.futures import ThreadPoolExecutor

API_KEY = "tsk_iVvVRams4gYx83pdgZfmRYtpuoRdAWxEMeLz-ERib8K"
HEADERS = {"Authorization": f"Bearer {API_KEY}"}
MODELS_DIR = "c:/Users/ADMIN/Desktop/eliteshoes/hypestep-next/public/models"
IMAGES_DIR = "c:/Users/ADMIN/Desktop/eliteshoes/hypestep-next/public/images/yupoo"

os.makedirs(MODELS_DIR, exist_ok=True)

def upload_file(filepath):
    url = "https://api.tripo3d.ai/v2/openapi/upload"
    with open(filepath, "rb") as f:
        files = {"file": ("image.jpg", f, "image/jpeg")}
        r = requests.post(url, headers=HEADERS, files=files, timeout=30)
        r.raise_for_status()
        return r.json()["data"]["image_token"]

def submit_task(image_token):
    url = "https://api.tripo3d.ai/v2/openapi/task"
    h = {"Authorization": f"Bearer {API_KEY}", "Content-Type": "application/json"}
    payload = {"type": "image_to_model", "file": {"type": "jpg", "file_token": image_token}}
    r = requests.post(url, headers=h, json=payload, timeout=30)
    r.raise_for_status()
    return r.json()["data"]["task_id"]

def poll_task(task_id):
    url = f"https://api.tripo3d.ai/v2/openapi/task/{task_id}"
    for _ in range(120):  # max 10 minutes
        r = requests.get(url, headers=HEADERS, timeout=30)
        item = r.json()["data"]
        status = item["status"]
        if status == "success":
            res = item.get("result", {})
            return (res.get("pbr_model") or res.get("model") or {}).get("url")
        elif status in ("failed", "error", "cancelled"):
            return None
        time.sleep(5)
    return None

def download_glb(url, out_path):
    r = requests.get(url, timeout=60)
    r.raise_for_status()
    with open(out_path, "wb") as f:
        f.write(r.content)

def process_image(img_path):
    basename = os.path.basename(img_path)
    # Product ID is the filename without the _0.jpg suffix
    product_id = basename.replace("_0.jpg", "")
    out_path = os.path.join(MODELS_DIR, f"{product_id}.glb")
    
    if os.path.exists(out_path) and os.path.getsize(out_path) > 1000:
        print(f"SKIP (exists): {product_id}")
        return
    
    try:
        print(f"Uploading: {product_id}")
        token = upload_file(img_path)
        
        task_id = submit_task(token)
        
        # save task id for recovery
        with open("tripo_tasks_final.txt", "a", encoding="utf-8") as f:
            f.write(f"{product_id},{task_id}\n")
        
        print(f"Polling task {task_id} for {product_id}...")
        model_url = poll_task(task_id)
        
        if model_url:
            download_glb(model_url, out_path)
            size_kb = os.path.getsize(out_path) // 1024
            print(f"SUCCESS: {product_id} → {size_kb}KB saved")
        else:
            print(f"FAILED: {product_id}")
    except Exception as e:
        print(f"ERROR {product_id}: {e}")

if __name__ == "__main__":
    # Get all main images (_0.jpg) using glob - avoids encoding issues
    all_main_images = sorted(glob.glob(os.path.join(IMAGES_DIR, "*_0.jpg")))
    print(f"Found {len(all_main_images)} products to process")
    
    # Check balance first
    bal = requests.get("https://api.tripo3d.ai/v2/openapi/user/balance", headers=HEADERS).json()
    print("Balance:", bal.get("data", {}))
    
    # 5 workers at once
    with ThreadPoolExecutor(max_workers=5) as ex:
        ex.map(process_image, all_main_images)
    
    # Final count
    glb_files = [f for f in os.listdir(MODELS_DIR) if f.endswith(".glb") and f != "shoe.glb"]
    print(f"\nAll done! {len(glb_files)}/{len(all_main_images)} models downloaded.")
