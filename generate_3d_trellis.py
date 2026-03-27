"""
generate_3d_trellis.py - Procesa todas las zapatillas con TRELLIS (gratuito)
Con reintentos, timeout y guardado de progreso.
"""
import os
import glob
import time
import shutil
import json
from gradio_client import Client, handle_file

IMAGES_DIR = "c:/Users/ADMIN/Desktop/eliteshoes/hypestep-next/public/images/yupoo"
MODELS_DIR = "c:/Users/ADMIN/Desktop/eliteshoes/hypestep-next/public/models"
PROGRESS_FILE = "c:/Users/ADMIN/Desktop/eliteshoes/trellis_progress.json"
os.makedirs(MODELS_DIR, exist_ok=True)

def load_progress():
    if os.path.exists(PROGRESS_FILE):
        with open(PROGRESS_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    return {"done": [], "failed": []}

def save_progress(progress):
    with open(PROGRESS_FILE, "w", encoding="utf-8") as f:
        json.dump(progress, f, ensure_ascii=True, indent=2)

def connect():
    print("Conectando a TRELLIS (Microsoft)...")
    c = Client("JeffreyXiang/TRELLIS")
    print("Conectado!\n")
    return c

def process_one(client, img_path, product_id, out_path):
    print(f"  1. Preprocesando imagen...")
    preprocessed = client.predict(
        image=handle_file(img_path),
        api_name="/preprocess_image"
    )

    print(f"  2. Generando 3D... (puede tardar 2-4 min)")
    client.predict(
        image=preprocessed,
        multiimages=None,
        seed=42,
        ss_guidance_strength=7.5,
        ss_sampling_steps=12,
        slat_guidance_strength=3.0,
        slat_sampling_steps=12,
        multiimage_algo="stochastic",
        api_name="/image_to_3d"
    )

    print(f"  3. Extrayendo GLB...")
    glb_result = client.predict(
        mesh_simplify=0.95,
        texture_size=1024,
        api_name="/extract_glb"
    )

    # Extract GLB path
    glb_src = None
    if isinstance(glb_result, (list, tuple)):
        for item in glb_result:
            if isinstance(item, str) and item.endswith(".glb") and os.path.exists(item):
                glb_src = item
                break
            elif isinstance(item, dict):
                p = item.get("path") or item.get("value")
                if p and str(p).endswith(".glb"):
                    glb_src = p
                    break
    elif isinstance(glb_result, str) and glb_result.endswith(".glb"):
        glb_src = glb_result

    if glb_src and os.path.exists(str(glb_src)):
        shutil.copy2(str(glb_src), out_path)
        size_kb = os.path.getsize(out_path) // 1024
        print(f"  ✓ Guardado: {size_kb} KB")
        return True
    else:
        print(f"  ✗ GLB no encontrado en: {glb_result}")
        return False


# --- Main ---
all_main_images = sorted(glob.glob(os.path.join(IMAGES_DIR, "*_0.jpg")))
progress = load_progress()
print(f"Total productos: {len(all_main_images)}")
print(f"Ya procesados exitosamente: {len(progress['done'])}")
print(f"Fallidos anteriores: {len(progress['failed'])}\n")

client = connect()
total = len(all_main_images)
done_count = 0
fail_count = 0

for i, img_path in enumerate(all_main_images):
    product_id = os.path.basename(img_path).replace("_0.jpg", "")
    out_path = os.path.join(MODELS_DIR, f"{product_id}.glb")

    # Skip already done
    if product_id in progress["done"] or (os.path.exists(out_path) and os.path.getsize(out_path) > 10000):
        print(f"[{i+1}/{total}] SALTAR: {product_id}")
        if product_id not in progress["done"]:
            progress["done"].append(product_id)
        done_count += 1
        continue

    print(f"\n[{i+1}/{total}] Procesando: {product_id}")

    max_retries = 2
    success = False
    for attempt in range(1, max_retries + 1):
        try:
            result = process_one(client, img_path, product_id, out_path)
            if result:
                progress["done"].append(product_id)
                if product_id in progress["failed"]:
                    progress["failed"].remove(product_id)
                save_progress(progress)
                done_count += 1
                success = True
                break
            else:
                print(f"  Intento {attempt} fallido, reintentando...")
                time.sleep(3)
        except KeyboardInterrupt:
            print("\nInterrumpido por usuario. Guardando progreso...")
            save_progress(progress)
            raise
        except Exception as e:
            print(f"  Intento {attempt} error: {e}")
            time.sleep(5)
            # Reconnect on error
            try:
                client = connect()
            except:
                pass

    if not success:
        print(f"  ✗ FALLO DEFINITIVO: {product_id}")
        if product_id not in progress["failed"]:
            progress["failed"].append(product_id)
        save_progress(progress)
        fail_count += 1

    time.sleep(2)

# Final
save_progress(progress)
glbs = [f for f in os.listdir(MODELS_DIR) if f.endswith(".glb") and f != "shoe.glb"]
print(f"\n{'='*50}")
print(f"PROCESO COMPLETADO")
print(f"  ✓ Exitosos esta sesión: {done_count}")
print(f"  ✗ Fallidos esta sesión: {fail_count}")
print(f"  Total modelos 3D en tienda: {len(glbs)}/{total}")
