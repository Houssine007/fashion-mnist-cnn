# 🧶 Projet Fashion-MNIST : Reconnaissance d'Articles de Mode

Bienvenue dans la documentation complète du projet **Fashion-MNIST Deep Learning**. Ce projet est une application full-stack permettant de classer des images de vêtements en utilisant un modèle d'intelligence artificielle (réseau de neurones convolutifs - CNN).

---

## 🚀 Aperçu du Projet

L'objectif de ce projet est de fournir une interface web interactive où un utilisateur peut télécharger une image d'un vêtement, et le système identifie automatiquement de quel type d'article il s'agit (T-shirt, Pantalon, Sac, Bottine, etc.).

### 🛠 Stack Technique
- **Frontend** : React.js (Interface moderne et réactive)
- **Backend** : Python Flask (API REST pour le service de prédiction)
- **IA/Deep Learning** : TensorFlow / Keras (Modèle CNN)
- **Dataset** : Fashion-MNIST (70 000 images de 10 catégories différentes)

---

## 📂 Structure du Projet

```text
deep learning/
├── backend/                # Serveur Flask et Modèle IA
│   ├── app.py              # Point d'entrée de l'API REST
│   ├── fashion_mnist_cnn.h5 # Modèle entraîné sauvegardé
│   ├── requirements.txt    # Dépendances Python
│   └── utils/              # Fonctions utilitaires
├── frontend/               # Application React
│   ├── src/                # Code source React
│   ├── public/             # Fichiers statiques
│   └── package.json        # Dépendances Node.js
├── training/               # Scripts d'entraînement
│   └── train_model.py      # Script de création et entraînement du modèle
└── export_images.py        # Script utilitaire d'export
```

---

## 🤖 Modèle d'Intelligence Artificielle

Le modèle utilisé est un **Réseau de Neurones Convolutifs (CNN)**, particulièrement efficace pour le traitement d'images.

### Architecture du Modèle :
1. **Convolution 2D** : 32 filtres (3x3), activation ReLU.
2. **Max Pooling** : Réduction de la dimension spatiale.
3. **Convolution 2D** : 64 filtres (3x3), activation ReLU.
4. **Max Pooling** : Réduction de la dimension spatiale.
5. **Flatten** : Conversion de la matrice 2D en vecteur 1D.
6. **Dense Layer** : 128 neurones pour l'apprentissage global.
7. **Dense Output** : 10 neurones (Softmax) pour les 10 classes de vêtements.

### Classes reconnues (10 catégories) :
1. T-shirt/top
2. Trouser (Pantalon)
3. Pullover
4. Dress (Robe)
5. Coat (Manteau)
6. Sandal
7. Shirt (Chemise)
8. Sneaker
9. Bag (Sac)
10. Ankle boot (Bottine)

---

## ⚙️ Installation et Configuration

### 1. Prérequis
- Python 3.9+
- Node.js & npm

### 2. Configuration du Backend
1. Naviguez dans le dossier `backend/`.
2. Installez les dépendances :
   ```bash
   pip install flask flask-cors tensorflow numpy pillow
   ```
3. (Optionnel) Ré-entraînez le modèle si nécessaire :
   ```bash
   python ../training/train_model.py
   ```

### 3. Configuration du Frontend
1. Naviguez dans le dossier `frontend/`.
2. Installez les dépendances :
   ```bash
   npm install
   ```

---

## 🏃 Lancement de l'Application

### Étape 1 : Démarrer le Backend
Dans le dossier `backend/`, lancez :
```bash
python app.py
```
Le serveur sera disponible sur `http://127.0.0.1:5000`.

### Étape 2 : Démarrer le Frontend
Dans le dossier `frontend/`, lancez :
```bash
npm start
```
L'interface s'ouvrira automatiquement sur `http://localhost:3000`.

---

## 📝 Utilisation
1. Ouvrez l'application dans votre navigateur.
2. Cliquez sur la zone de téléchargement d'image.
3. Sélectionnez une image de vêtement (format 28x28 grayscale idéalement, mais le backend redimensionne automatiquement).
4. Visualisez la prédiction et l'indice de confiance affichés par l'IA.

---

## 🛠 Maintenance et Améliorations
- **Data Augmentation** : Pour améliorer la précision du modèle.
- **Dockerization** : Pour un déploiement plus facile.
- **Aesthetics** : Amélioration continue du design du frontend (Glassmorphism, animations).

---

