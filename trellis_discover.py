"""
generate_3d_trellis.py
Generador GRATUITO de modelos 3D usando TRELLIS (Microsoft) en Hugging Face.
https://huggingface.co/spaces/JeffreyXiang/TRELLIS
"""
import os
import glob
import time
import shutil
from gradio_client import Client, handle_file

IMAGES_DIR = "c:/Users/ADMIN/Desktop/eliteshoes/hypestep-next/public/images/yupoo"
MODELS_DIR = "c:/Users/ADMIN/Desktop/eliteshoes/hypestep-next/public/models"
os.makedirs(MODELS_DIR, exist_ok=True)

print("Conectando a TRELLIS (Microsoft) en Hugging Face...")
print("Puede tardar 30-60 segundos si el espacio está dormido...\n")
client = Client("JeffreyXiang/TRELLIS")

# Print available API endpoints
print("APIs disponibles:")
for api in client.view_api(return_format="dict").get("named_endpoints", {}).keys():
    print(f"  {api}")
print()
