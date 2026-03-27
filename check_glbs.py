import json, os

with open('c:/Users/ADMIN/Desktop/eliteshoes/hypestep-next/scraped_products_extended.json', encoding='utf-8') as f:
    prods = json.load(f)

glb_dir = 'c:/Users/ADMIN/Desktop/eliteshoes/hypestep-next/public/models'
ready = [f[:-4] for f in os.listdir(glb_dir) if f.endswith('.glb') and f != 'shoe.glb']

for i, p in enumerate(prods):
    if p['id'] in ready:
        print(f"numericId={i+1} chineseId={p['id']}")
