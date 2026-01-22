# Flask application
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import pickle, os
from sklearn.metrics.pairwise import cosine_similarity
from model import extract_features

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# Load extracted features
with open("monkey_features.pkl", "rb") as f:
    dataset_features, image_paths = pickle.load(f)

@app.route("/search", methods=["POST"])
def search():
    file = request.files["image"]
    query_path = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(query_path)

    query_feature = extract_features(query_path)
    similarities = cosine_similarity([query_feature], dataset_features)[0]

    top_idx = similarities.argsort()[-5:][::-1]

    results = [os.path.basename(image_paths[i]) for i in top_idx]
    return jsonify(results)

@app.route("/static/dataset/<path:filename>")
def serve_image(filename):
    return send_from_directory("static/dataset", filename)

if __name__ == "__main__":
    app.run(debug=True)
