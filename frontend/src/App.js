import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [file, setFile] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    if (selectedFile) {
      setPreviewUrl(URL.createObjectURL(selectedFile));
    }
  };

  const searchImages = async () => {
    if (!file) {
      alert("Please select an image first!");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await axios.post(
        "http://localhost:5000/search",
        formData
      );
      setResults(res.data);
    } catch (error) {
      console.error("Error searching images:", error);
      alert("Error searching images. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="header">
        <h1 className="title">🐵 Monkey Image Finder</h1>
        <p className="subtitle">Discover similar monkey images using AI-powered search</p>
      </div>

      <div className="search-section">
        <div className="upload-card">
          <div className="file-input-wrapper">
            <input 
              type="file" 
              id="file-upload"
              className="file-input"
              accept="image/*"
              onChange={handleFileChange} 
            />
            <label htmlFor="file-upload" className="file-label">
              <svg className="upload-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <span>{file ? file.name : "Choose an image"}</span>
            </label>
          </div>
          
          {previewUrl && (
            <div className="preview-container">
              <img src={previewUrl} alt="Preview" className="preview-image" />
            </div>
          )}
          
          <button 
            className="search-button" 
            onClick={searchImages}
            disabled={loading || !file}
          >
            {loading ? (
              <>
                <span className="spinner"></span>
                Searching...
              </>
            ) : (
              <>
                <svg className="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Find Similar Images
              </>
            )}
          </button>
        </div>
      </div>

      {results.length > 0 && (
        <div className="results-section">
          <h2 className="results-title">Similar Images Found</h2>
          <div className="results-grid">
            {results.map((img, i) => (
              <div key={i} className="result-card">
                <img
                  src={`http://localhost:5000/static/dataset/${img}`}
                  alt={`Similar monkey ${i + 1}`}
                  className="result-image"
                />
                <div className="result-overlay">
                  <span className="result-number">#{i + 1}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
