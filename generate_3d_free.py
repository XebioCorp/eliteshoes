"""
generate_3d_free.py
Generador GRATUITO de modelos 3D usando TripoSR de Stability AI
vía Hugging Face Spaces (sin costo, sin API Key).

Requisitos:
    pip install gradio_client

Uso:
    python generate_3d_free.py
"""
import os
import glob
import time
import shutil
from pathlib import Path

try:
    from gradio_client import Client, handle_file
except ImportError:
    import subprocess, sys
    print("Instalando gradio_client...")
    subprocess.check_call([sys.executable, "-m", "pip", "install", "gradio_client"])
    from gradio_client import Client, handle_file

IMAGES_DIR = "c:/Users/ADMIN/Desktop/eliteshoes/hypestep-next/public/images/yupoo"
MODELS_DIR = "c:/Users/ADMIN/Desktop/eliteshoes/hypestep-next/public/models"
os.makedirs(MODELS_DIR, exist_ok=True)

# Connect to TripoSR free Hugging Face Space
print("Conectando a TripoSR (Stability AI) en Hugging Face... puede tardar unos segundos.")
client = Client("stabilityai/TripoSR")

# Get all main images (_0.jpg)
all_main_images = sorted(glob.glob(os.path.join(IMAGES_DIR, "*_0.jpg")))
print(f"Se encontraron {len(all_main_images)} productos")

# Count already done
done = [f for f in os.listdir(MODELS_DIR) if f.endswith(".glb") and f != "shoe.glb"]
print(f"Ya completados: {len(done)}")

success = 0
failed = 0

for img_path in all_main_images:
    product_id = os.path.basename(img_path).replace("_0.jpg", "")
    out_path = os.path.join(MODELS_DIR, f"{product_id}.glb")
    
    if os.path.exists(out_path) and os.path.getsize(out_path) > 10000:
        print(f"  SALTAR (ya existe): {product_id}")
        continue
    
    print(f"\nProcesando: {product_id}")
    try:
        # TripoSR expects: image, mc_resolution (int), remove_background (bool)
        result = client.predict(
            img_in=handle_file(img_path),
            mc_resolution=256,
            api_name="/generate"
        )
        
        # Result is a tuple: (rendered_gif_path, glb_path)
        # or sometimes just a path to the glb
        print(f"  Resultado: {result}")
        
        # Extract the GLB path from result
        glb_src = None
        if isinstance(result, (list, tuple)):
            for item in result:
                if isinstance(item, str) and item.endswith(".glb"):
                    glb_src = item
                    break
                elif isinstance(item, dict) and "path" in item:
                    glb_src = item["path"]
                    break
        elif isinstance(result, str) and ".glb" in result:
            glb_src = result
        
        if glb_src and os.path.exists(glb_src):
            shutil.copy2(glb_src, out_path)
            size_kb = os.path.getsize(out_path) // 1024
            print(f"  SUCCESS: {product_id} → {size_kb}KB guardado")
            success += 1
        else:
            print(f"  FALLO: No se encontró el GLB en la respuesta: {result}")
            failed += 1
            
    except Exception as e:
        print(f"  ERROR {product_id}: {e}")
        failed += 1
        # Small delay to avoid rate limiting
        time.sleep(3)
    
    # Small delay between requests to be kind to the free server
    time.sleep(2)

print(f"\n=== COMPLETADO ===")
print(f"  Exitosos: {success}")
print(f"  Fallidos: {failed}")
glbs = [f for f in os.listdir(MODELS_DIR) if f.endswith(".glb") and f != "shoe.glb"]
print(f"  Total modelos en disco: {len(glbs)}")
