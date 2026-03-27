import urllib.request
import os

url = "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/MaterialsVariantsShoe/glTF-Binary/MaterialsVariantsShoe.glb"
output_dir = "c:/Users/ADMIN/Desktop/eliteshoes/hypestep-next/public/models"
os.makedirs(output_dir, exist_ok=True)
output_path = os.path.join(output_dir, "shoe.glb")

try:
    print("Downloading Shoe.glb...")
    urllib.request.urlretrieve(url, output_path)
    print("Finished!")
except Exception as e:
    alt_url = "https://raw.githubusercontent.com/pmndrs/drei-assets/master/shoe.glb"
    print("Trying alternative shoe URL...", alt_url)
    urllib.request.urlretrieve(alt_url, output_path)
    print("Finished alternative!")
