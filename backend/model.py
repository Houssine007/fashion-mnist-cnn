import tensorflow as tf

MODEL_PATH = "fashion_mnist_cnn.h5"

def load_model():
    return tf.keras.models.load_model(MODEL_PATH)
