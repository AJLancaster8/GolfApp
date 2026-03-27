from tensorflow.keras.models import load_model
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, 'digit_predict_model.h5')
TEST_PATH = os.path.join(BASE_DIR, 'content', 'Test.csv')

if not os.path.exists(MODEL_PATH):
    raise FileNotFoundError(f"Model file not found: {MODEL_PATH}")
if not os.path.exists(TEST_PATH):
    raise FileNotFoundError(f"Test data file not found: {TEST_PATH}")

# Load the existing trained model
model = load_model(MODEL_PATH)

# Load and preprocess test data
test_data = pd.read_csv(TEST_PATH)
X_test = test_data.values.astype('float32') / 255.0
X_test = X_test.reshape(-1, 28, 28, 1)
predictions = model.predict(X_test)
predicted_labels = np.argmax(predictions, axis=1)
for i in range(5):
    plt.imshow(X_test[i].reshape(28, 28), cmap='gray')
    plt.title(f"Predicted: {predicted_labels[i]}")
    plt.axis('off')
    plt.show()
