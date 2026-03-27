import os
import requests
from bs4 import BeautifulSoup
import json
import urllib.parse
from pathlib import Path

BASE_URL = "https://zghmy.x.yupoo.com"

output_dir = Path("c:/Users/ADMIN/Desktop/eliteshoes/hypestep-next/public/images/yupoo")
output_dir.mkdir(parents=True, exist_ok=True)

headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36",
    "Referer": "https://zghmy.x.yupoo.com/"
}

products = []

def download_image(img_url, filename):
    try:
        if not img_url.startswith("http"):
            img_url = "https:" + img_url
        res = requests.get(img_url, headers=headers, stream=True, timeout=10)
        if res.status_code == 200:
            with open(output_dir / filename, 'wb') as f:
                for chunk in res.iter_content(1024):
                    f.write(chunk)
            return True
        else:
            print(f"Failed to download image: {img_url} with status {res.status_code}")
    except Exception as e:
        print(f"Error downloading {img_url}: {e}")
    return False

def translate_or_refine_name(chinese_name):
    # This is handled dynamically later, for now we keep the original and a cleaned-up version
    return chinese_name

print("Scraping everything from main page")
url = "https://zghmy.x.yupoo.com"
res = requests.get(url, headers=headers, timeout=10)

if res.status_code != 200:
    print(f"Failed to fetch {url}")
else:
    soup = BeautifulSoup(res.text, 'html.parser')
    albums = soup.select('a.album__main')
    print(f"Found {len(albums)} albums on main page")
    
    for album in albums:
        title = album.get("title", "").strip()
        img = album.select_one("img")
        if not img:
            continue
            
        img_url = img.get("data-src") or img.get("src")
        if not img_url:
            continue
            
        print(f"Found: {title} - {img_url}")
        
        # We will create a slug
        safe_title = "".join([c if c.isalnum() else "_" for c in title])
        filename = f"{safe_title}.jpg"
        
        if download_image(img_url, filename):
            products.append({
                "id": safe_title,
                "name": title,
                "original_name": title,
                "category": "Sneakers",
                "image": f"/images/yupoo/{filename}",
                "price": 120 # We'll fill this later
            })

with open("c:/Users/ADMIN/Desktop/eliteshoes/hypestep-next/scraped_products.json", "w", encoding="utf-8") as f:
    json.dump(products, f, ensure_ascii=False, indent=2)

print(f"Finished. Scraped {len(products)} products.")
