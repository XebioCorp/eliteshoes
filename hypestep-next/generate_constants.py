import json
import re

with open("c:/Users/ADMIN/Desktop/eliteshoes/hypestep-next/scraped_products_extended.json", "r", encoding="utf-8") as f:
    products = json.load(f)

# Comprehensive Chinese → Spanish/English mapping
color_map = {
    # Colors
    "军绿色": "Verde Militar",
    "卡其": "Caqui",
    "水泥": "Cemento",
    "大巴黎": "PSG",
    "奥利奥": "Oreo",
    "雷电": "Thunder",
    "情人节": "Valentine",
    "电母": "Lightning",
    "恐惧包": "Fear Pack",
    "恐惧": "Fear Pack",
    "镭射": "Laser",
    "透明": "Transparente",
    "乔四": "",
    "大学": "University",
    "北卡": "UNC",
    "沙漠苔": "Desert Moss",
    "烟灰": "Smoke Grey",
    "午夜": "Midnight",
    "热熔岩": "Lava",
    "亮彩": "Brights",
    "小阿姆": "Slim Shady",
    "梦多啦": "Mondrian",
    "薄荷": "Mint",
    "酒红": "Borgoña",
    "红砖": "Rust",
    "摩卡": "Mocha",
    "扎蓝": "Tie-Dye",
    "粉红蓝": "Rosado Azul",
    "冰蓝": "Ice Blue",
    "沙漠黄": "Desert Yellow",
    "黑蓝": "Negro Azul",
    "绿扣": "Verde",
    "棕白": "Marrón Blanco",
    "黑镭射": "Negro Laser",
    "皇家蓝": "Royal Blue",
    "灰石": "Grey Stone",
    "黑毛毛": "Negro Shaggy",
    "蓝花": "Floral Azul",
    "奶茶": "Milk Tea",
    "黑金": "Negro Dorado",
    "白红黑": "Blanco Rojo Negro",
    "黑红": "Negro Rojo",
    "白红": "Blanco Rojo",
    "白黑红": "Blanco Negro Rojo",
    "白黑": "Blanco Negro",
    "黑白": "Negro Blanco",
    "白绿": "Blanco Verde",
    "白蓝红": "Blanco Azul Rojo",
    "白蓝": "Blanco Azul",
    "白紫蓝": "Blanco Morado Azul",
    "白紫": "Blanco Morado",
    "白棕": "Blanco Marrón",
    "白灰": "Blanco Gris",
    "白粉": "Blanco Rosa",
    "白卡其": "Blanco Caqui",
    "白色": "Blanco",
    "乔四透明黑": "Transparente Negro",
    "312情人节": "Valentine",
    "312午夜蓝": "Midnight Blue",
    "312北卡蓝": "UNC Blue",
    "312亮彩": "Brights",
    "312橘黑": "Naranja Negro",
    "312水蓝": "Azul Agua",
    "312灰色": "Gris",
    "312灰蓝": "Gris Azul",
    # Single chars fallback
    "白": "Blanco",
    "黑": "Negro",
    "红": "Rojo",
    "蓝": "Azul",
    "绿": "Verde",
    "灰": "Gris",
    "紫": "Morado",
    "黄": "Amarillo",
    "金": "Dorado",
    "银": "Plateado",
    "粉": "Rosa",
    "棕": "Marrón",
    "橙": "Naranja",
    "橘": "Naranja",
    "猫": "Cat",
    "冰": "Ice",
    "沙": "Arena",
    "火": "Fuego",
}

def clean_name(name):
    name = str(name)
    # Remove size ranges like 36-46 or 36_46
    name = re.sub(r'\d{2}[-_]\d{2}', '', name)
    name = re.sub(r'/[^\s]*', '', name)
    name = name.strip().strip('_').strip()

    # Detect model base
    if "312" in name:
        base = "Air Jordan Legacy 312"
        name = name.replace("312", "")
    elif "乔四" in name or "猫" in name or "大巴黎" in name or "雷电" in name or "水泥" in name:
        base = "Air Jordan 4"
        name = name.replace("乔四", "")
    else:
        base = "Air Jordan 4"

    # Apply full phrase mappings first (longer strings first to avoid partial match)
    for zh in sorted(color_map.keys(), key=len, reverse=True):
        name = name.replace(zh, color_map[zh])

    # Strip leftover Chinese chars completely
    name = re.sub(r'[\u4e00-\u9fff]+', '', name)

    # Clean extra underscores, spaces, punctuation
    name = re.sub(r'[_]+', ' ', name)
    name = re.sub(r'\s+', ' ', name)
    name = name.strip()

    if name:
        return f"{base} '{name.title()}'"
    return base


ts_content = """import { Sneaker } from './types';

export const SNEAKERS: Sneaker[] = [
"""

import os
SELECTIONS_FILE = 'c:/Users/ADMIN/Desktop/eliteshoes/selected_main_images.json'
selected_images = {}
if os.path.exists(SELECTIONS_FILE):
    with open(SELECTIONS_FILE, 'r', encoding='utf-8') as sf:
        selected_images = json.load(sf)

import hashlib

for i, p in enumerate(products):
    trans_name = clean_name(p['name'])
    desc = f"Zapatillas premium {trans_name}. Materiales de alta calidad y construcción impecable."
    
    # Precios psicológicos atractivos y variables (determinístico basado en el ID)
    hash_val = int(hashlib.md5(p['id'].encode('utf-8')).hexdigest(), 16)
    price_options = [69.50, 69.90, 69.95, 69.99, 68.90]
    price = price_options[hash_val % len(price_options)]

    all_imgs = p.get('images', [p['image']])
    model_id = p['id']

    # Use selected image if available, else first one
    main_image = selected_images.get(model_id, all_imgs[0])
    
    # Put main image at index 0 for UI correctly
    reordered_images = [main_image] + [img for img in all_imgs if img != main_image]
    images_str = json.dumps(reordered_images)
    numeric_id = i + 1

    ts_content += f"""  {{
    id: '{numeric_id}',
    modelId: '{model_id}',
    name: "{trans_name}",
    brand: 'Nike',
    price: {price},
    image: "{main_image}",
    images: {images_str},
    description: "{desc}"
  }},
"""

ts_content = ts_content.rstrip(",\n") + "\n];\n\n"
ts_content += "export const BRANDS = ['Nike', 'Adidas', 'New Balance', 'Puma', 'Reebok', 'Asics', 'Otros'];\n"
ts_content += "export const SIZES = ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12', 'US 13', 'US 14', 'US 15'];\n"

with open("c:/Users/ADMIN/Desktop/eliteshoes/hypestep-next/src/constants.ts", "w", encoding="utf-8") as f:
    f.write(ts_content)

# Verify: check for any remaining Chinese
remaining = re.findall(r'name: "[^"]*[\u4e00-\u9fff][^"]*"', ts_content)
if remaining:
    print(f"WARNING: {len(remaining)} nombres aún tienen caracteres chinos:")
    for r in remaining:
        print(f"  {r}")
else:
    print("✓ Sin caracteres chinos en ningún nombre de producto")

print(f"constants.ts actualizado con {len(products)} productos!")
