import os
import requests
import time
import json
import sys
import traceback
from concurrent.futures import ThreadPoolExecutor

API_KEY = "tsk_iVvVRams4gYx83pdgZfmRYtpuoRdAWxEMeLz-ERib8K"
HEADERS = {"Authorization": f"Bearer {API_KEY}"}

def upload_file(filepath):
    print(f"Uploading {filepath}...")
    url = "https://api.tripo3d.ai/v2/openapi/upload"
    with open(filepath, "rb") as f:
        files = {"file": (os.path.basename(filepath), f, "image/jpeg")}
        res = requests.post(url, headers=HEADERS, files=files)
        res.raise_for_status()
        data = res.json()
        return data['data']['image_token']

def submit_task(image_token):
    url = "https://api.tripo3d.ai/v2/openapi/task"
    payload = {
        "type": "image_to_model",
        "file": {
            "type": "jpg",
            "file_token": image_token
        }
    }
    headers = {
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json"
    }
    res = requests.post(url, headers=headers, json=payload)
    res.raise_for_status()
    data = res.json()
    return data['data']['task_id']

def poll_task(task_id):
    url = f"https://api.tripo3d.ai/v2/openapi/task/{task_id}"
    while True:
        res = requests.get(url, headers=HEADERS)
        data = res.json()
        item = data['data']
        status = item['status']
        if status == 'success':
            res_obj = item.get('result', {})
            return res_obj.get('pbr_model', {}).get('url') or res_obj.get('model', {}).get('url') or item.get('output', {}).get('model')
        elif status in ('failed', 'error', 'cancelled'):
            return None
        time.sleep(5)

def process_product(p):
    out_path = f"c:/Users/ADMIN/Desktop/eliteshoes/hypestep-next/public/models/{p['id']}.glb"
    if os.path.exists(out_path):
        print(f"Skipping {p['name']} (Already exists)")
        return
        
    img_path = "c:/Users/ADMIN/Desktop/eliteshoes/hypestep-next/public" + p['image']
    if not os.path.exists(img_path):
        print(f"Skipping {p['name']}: Image {img_path} not found")
        return
        
    print(f"Starting product: {p['name']}")
    try:
        token = upload_file(img_path)
        task_id = submit_task(token)
        with open("tripo_tasks.txt", "a", encoding="utf-8") as f:
            f.write(f"{p['id']},{task_id}\n")
            
        model_url = poll_task(task_id)
        
        if model_url:
            model_res = requests.get(model_url)
            model_res.raise_for_status()
            with open(out_path, "wb") as mf:
                mf.write(model_res.content)
            print(f"Success! Model for {p['name']} saved to {out_path}")
            
            # Save the tripo log for tracking successful output
            with open("tripo.log", "a", encoding="utf-8") as f:
                f.write(f"SUCCESS: {p['name']}\n")
        else:
            print(f"Failed to generate model for {p['name']}")
    except Exception as e:
        print(f"Error on {p['name']}: {e}")

if __name__ == "__main__":
    with open("c:/Users/ADMIN/Desktop/eliteshoes/hypestep-next/scraped_products_extended.json", "r", encoding="utf-8") as f:
        products = json.load(f)
        
    print(f"Processing {len(products)} products...")
    with ThreadPoolExecutor(max_workers=5) as executor:
        executor.map(process_product, products)
        
    print("All tasks completed!")
