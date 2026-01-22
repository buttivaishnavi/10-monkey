import os
import pickle
import sys
sys.path.append('backend')
from model import extract_features
from tqdm import tqdm

DATASET_DIR = "backend/static/dataset"

image_paths = []
features = []

# Get all images
for img in os.listdir(DATASET_DIR):
    if img.lower().endswith(('.jpg', '.jpeg', '.png')):
        image_paths.append(os.path.join(DATASET_DIR, img))

print(f"Found {len(image_paths)} images")
print("Extracting features...")

# Extract features
for img_path in tqdm(image_paths):
    try:
        feat = extract_features(img_path)
        features.append(feat)
    except Exception as e:
        print(f"Error processing {img_path}: {e}")

# Save to pickle
with open("backend/monkey_features.pkl", "wb") as f:
    pickle.dump((features, image_paths), f)

print(f"✅ Saved features for {len(features)} images to backend/monkey_features.pkl")
