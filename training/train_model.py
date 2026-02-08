import tensorflow as tf
from tensorflow.keras import layers, models
from tensorflow.keras.datasets import fashion_mnist

# Charger le dataset
(X_train, y_train), (X_test, y_test) = fashion_mnist.load_data()

# Normalisation
X_train = X_train / 255.0
X_test = X_test / 255.0

# Reshape (channel)
X_train = X_train.reshape(-1, 28, 28, 1)
X_test = X_test.reshape(-1, 28, 28, 1)




# Modèle CNN
model = models.Sequential([
    layers.Conv2D(32, (3,3), activation='relu', input_shape=(28,28,1)),
    layers.MaxPooling2D((2,2)),
    layers.Conv2D(64, (3,3), activation='relu'),
    layers.MaxPooling2D((2,2)),
    layers.Flatten(),
    layers.Dense(128, activation='relu'),
    layers.Dense(10, activation='softmax')
])




model.compile(
    optimizer='adam',
    loss='sparse_categorical_crossentropy',
    metrics=['accuracy']
)

model.fit(X_train, y_train, epochs=10, batch_size=128, validation_split=0.1)


# Sauvegarde
model.save("../backend/fashion_mnist_cnn.h5")
print("✅ Modèle sauvegardé dans backend/")
