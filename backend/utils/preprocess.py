import numpy as np
from PIL import Image

def preprocess_image(file):
    img = Image.open(file).convert("L").resize((28, 28))
    img = np.array(img) / 255.0
    img = img.reshape(1, 28, 28, 1)
    return img
