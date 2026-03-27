import os
import requests
from bs4 import BeautifulSoup
import json
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor

BASE_URL = "https://zghmy.x.yupoo.com"
output_dir = Path("c:/Users/ADMIN/Desktop/eliteshoes/hypestep-next/public/images/yupoo")
output_dir.mkdir(parents=True, exist_ok=True)

headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
    "Referer": "https://zghmy.x.yupoo.com/"
}

print("Scraping main page to get album links...")
res = requests.get(BASE_URL, headers=headers, timeout=10)
soup = BeautifulSoup(res.text, 'html.parser')
albums = soup.select('a.album__main')
print(f"Found {len(albums)} albums on main page")

def download_image(img_url, filename):
    try:
        if not img_url.startswith("http"):
            img_url = "https:" + img_url
        if not (output_dir / filename).exists():
            res = requests.get(img_url, headers=headers, stream=True, timeout=10)
            if res.status_code == 200:
                with open(output_dir / filename, 'wb') as f:
                    for chunk in res.iter_content(1024):
                        f.write(chunk)
                return True
            return False
        return True # File exists
    except Exception as e:
        print(f"Error downloading {img_url}: {e}")
        return False

def scrape_album_details(album):
    title = album.get("title", "").strip()
    href = album.get("href")
    
    if not href:
        return None
        
    safe_title = "".join([c if c.isalnum() else "_" for c in title])
    
    album_url = BASE_URL + href
    try:
        a_res = requests.get(album_url, headers=headers, timeout=10)
        a_soup = BeautifulSoup(a_res.text, 'html.parser')
        
        images = a_soup.select('img')
        valid_images = []
        for img in images:
            src = img.get('data-src') or img.get('src')
            if src and 'photo.yupoo.com' in src and '/big.' in src:
                valid_images.append(src)
                
        # Remove arbitrary limit to fetch all photos in the album
        
        downloaded = []
        for idx, img_url in enumerate(valid_images):
            filename = f"{safe_title}_{idx}.jpg"
            if download_image(img_url, filename):
                downloaded.append(f"/images/yupoo/{filename}")
                
        if not downloaded:
            # Maybe look for medium if big not found
            for img in images:
                src = img.get('data-src') or img.get('src')
                if src and 'photo.yupoo.com' in src and '/medium.' in src:
                    valid_images.append(src)
            for idx, img_url in enumerate(valid_images):
                filename = f"{safe_title}_{idx}.jpg"
                if download_image(img_url, filename):
                    downloaded.append(f"/images/yupoo/{filename}")
        
        if downloaded:
            print(f"Downloaded {len(downloaded)} images for {title}")
            return {
                "id": safe_title,
                "name": title,
                "original_name": title,
                "category": "Sneakers",
                "image": downloaded[0],
                "images": downloaded,
                "price": 120
            }
    except Exception as e:
        print(f"Error processing album {title}: {e}")
    return None

products = []
with ThreadPoolExecutor(max_workers=20) as executor:
    results = list(executor.map(scrape_album_details, albums))

for r in results:
    if r:
        products.append(r)

with open("c:/Users/ADMIN/Desktop/eliteshoes/hypestep-next/scraped_products_extended.json", "w", encoding="utf-8") as f:
    json.dump(products, f, ensure_ascii=False, indent=2)

print(f"Finished. Scraped {len(products)} products with extended images.")
