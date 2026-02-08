from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
import numpy as np
from PIL import Image

app = Flask(__name__)
CORS(app) # Autorise les requêtes provenant du frontend React

# Charger le modèle
model = tf.keras.models.load_model("fashion_mnist_cnn.h5")

class_names = ["T-shirt/top", "Trouser", "Pullover", "Dress", "Coat",
               "Sandal", "Shirt", "Sneaker", "Bag", "Ankle boot"]

@app.route("/predict", methods=["POST"])
def predict():
    if "file" not in request.files:
        return jsonify({"error": "Aucun fichier envoyé"}), 400

    file = request.files["file"]
    img = Image.open(file).convert("L").resize((28,28))

    img = np.array(img) / 255.0
    img = img.reshape(1,28,28,1)

    preds = model.predict(img)
    class_index = int(np.argmax(preds))
    confidence = float(np.max(preds))

    return jsonify({
        "class": class_names[class_index],
        "confidence": confidence
    })

if __name__ == "__main__":
    app.run(debug=True)

