import numpy as np
import struct
from PIL import Image
import os

# Fonctions pour lire les fichiers IDX
def load_images(file_path):
    with open(file_path, 'rb') as f:
        # Lire l'en-tête (Magic number, nombre d'images, lignes, colonnes)
        magic, num, rows, cols = struct.unpack(">IIII", f.read(16))
        images = np.fromfile(f, dtype=np.uint8)
        images = images.reshape(num, rows, cols)
    return images

# Charger les données (Chemin vers ton fichier sur D:)
# Note: On utilise le chemin absolu vers le fichier d'images
img_file_path = r"D:\HoussineStudies\MyProject\t10k-images-idx3-ubyte\t10k-images-idx3-ubyte"
X_test = load_images(img_file_path)

# Dossier de sortie
output_dir = "test_images_extracted"
os.makedirs(output_dir, exist_ok=True)

print(f"Extraction de {min(100, len(X_test))} images...")

# Sauvegarder les 100 premières images (car on n'a pas les labels pour les classer)
for i in range(min(100, len(X_test))):
    img = Image.fromarray(X_test[i])
    img.save(os.path.join(output_dir, f"img_{i}.png"))

print(f"✅ {min(100, len(X_test))} images exportées dans le dossier '{output_dir}/'")

