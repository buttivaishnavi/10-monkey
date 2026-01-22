import React, { useState } from "react";
import axios from "axios";

function App() {
  const [file, setFile] = useState(null);
  const [results, setResults] = useState([]);

  const searchImages = async () => {
    const formData = new FormData();
    formData.append("image", file);

    const res = await axios.post(
      "http://localhost:5000/search",
      formData
    );

    setResults(res.data);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Monkey Image Similarity Search</h2>

      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={searchImages}>Search</button>

      <h3>Similar Images</h3>
      {results.map((img, i) => (
        <img
          key={i}
          src={`http://localhost:5000/static/dataset/${img}`}
          width="150"
          alt=""
        />
      ))}
    </div>
  );
}

export default App;
