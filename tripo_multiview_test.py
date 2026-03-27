"""
Test script to verify the Tripo3D multiview_to_model API format.
Uses multiple photos of one sneaker to reconstruct a complete 3D model.
"""
import os
import requests
import time
import json
import glob

API_KEY = "tsk_iVvVRams4gYx83pdgZfmRYtpuoRdAWxEMeLz-ERib8K"
HEADERS = {"Authorization": f"Bearer {API_KEY}"}
IMAGES_DIR = "c:/Users/ADMIN/Desktop/eliteshoes/hypestep-next/public/images/yupoo"

def upload_file(filepath):
    url = "https://api.tripo3d.ai/v2/openapi/upload"
    with open(filepath, "rb") as f:
        files = {"file": ("image.jpg", f, "image/jpeg")}
        r = requests.post(url, headers=HEADERS, files=files, timeout=30)
        r.raise_for_status()
        return r.json()["data"]["image_token"]

def poll_task(task_id):
    url = f"https://api.tripo3d.ai/v2/openapi/task/{task_id}"
    for _ in range(120):
        r = requests.get(url, headers=HEADERS, timeout=30)
        item = r.json()["data"]
        status = item["status"]
        print(f"  Status: {status} ({item.get('progress',0)}%)")
        if status == "success":
            res = item.get("result", {})
            return (res.get("pbr_model") or res.get("model") or {}).get("url")
        elif status in ("failed", "error", "cancelled"):
            print("  FAILED:", item)
            return None
        time.sleep(5)
    return None

# Pick first product with multiple images: 312_情人节 has 6 images
product_id = "312_情人节"
all_imgs = sorted(glob.glob(os.path.join(IMAGES_DIR, f"{product_id}_*.jpg")))
print(f"Found {len(all_imgs)} images: {[os.path.basename(i) for i in all_imgs]}")

# Upload all images
tokens = []
for img in all_imgs:
    print(f"Uploading {os.path.basename(img)}...")
    t = upload_file(img)
    tokens.append(t)
print(f"Uploaded {len(tokens)} images, tokens: {tokens}")

# Build multiview payload — Tripo expects an array of file objects
files_payload = [{"type": "jpg", "file_token": t} for t in tokens]

# Try multiview_to_model
h = {"Authorization": f"Bearer {API_KEY}", "Content-Type": "application/json"}
payload = {
    "type": "image_to_model",              # fallback if multiview not available
    "multiview_to_model": True,
    "files": files_payload,
    "file": files_payload[0]              # front view required for single-image fallback
}

print("\nSubmitting multiview task...")
r = requests.post("https://api.tripo3d.ai/v2/openapi/task", headers=h, json=payload)
print("Response:", r.status_code, r.text[:800])
