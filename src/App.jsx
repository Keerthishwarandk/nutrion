import { useState, useEffect } from "react";
import CameraCapture from "./Components/CameraCapture";
import ImageUploader from "./Components/ImageUploader";
import "./App.css";

export default function App() {
  const [model, setModel] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [prediction, setPrediction] = useState([]);
  const [caloriesData, setCaloriesData] = useState([]);
  const [calorieResult, setCalorieResult] = useState(null);

  // Load Teachable Machine model + calories JSON
  useEffect(() => {
    async function loadTMModel() {
      try {
        const modelURL = "/models/model.json";
        const metadataURL = "/models/metadata.json";

        console.log("⏳ Loading Teachable Machine model...");
        const loadedModel = await window.tmImage.load(modelURL, metadataURL);
        console.log("🎉 TM Model loaded!");
        setModel(loadedModel);
      } catch (err) {
        console.error("❌ Model load error:", err);
      }
    }

    async function loadCalories() {
      try {
        const res = await fetch("/fruits_calories.json");
        const json = await res.json();
        setCaloriesData(json.fruits_calories);
      } catch (err) {
        console.error("❌ Error loading calories JSON:", err);
      }
    }

    loadTMModel();
    loadCalories();
  }, []);

  // CLASSIFY
  const classifyImage = async () => {
    if (!model || !selectedImage) {
      alert("Capture or upload an image first!");
      return;
    }

    const img = new Image();
    img.src = selectedImage;

    img.onload = async () => {
      const result = await model.predict(img);

      const finalOutput = result.map((res) => ({
        className: res.className,
        probability: res.probability.toFixed(2),
      }));

      setPrediction(finalOutput);

      // Take highest probability prediction
      const best = finalOutput.reduce((max, item) =>
        item.probability > max.probability ? item : max
      );

      // Compare with calories JSON
      const matchedFruit = caloriesData.find(
        (fruit) =>
          fruit.fruit_name.toLowerCase() === best.className.toLowerCase()
      );

      if (matchedFruit) {
        setCalorieResult({
          fruit: matchedFruit.fruit_name,
          calories: matchedFruit.calories_per_100g,
        });
      } else {
        setCalorieResult({ fruit: best.className, calories: "Not Found" });
      }
    };
  };

  return (
    <div className="nutrion-container">
      <h1 className="title">Nutrion</h1>
      <p className="subtitle">Smart Food Classifier powered by AI</p>

      <div className="card">
        <CameraCapture onImageCapture={setSelectedImage} />
        <ImageUploader onImageSelect={setSelectedImage} />
      </div>

      {selectedImage && (
        <div className="preview-card">
          <h3>Image Preview</h3>
          <img src={selectedImage} alt="preview" className="preview-img" />

          <button className="classify-btn" onClick={classifyImage}>
            Classify Food
          </button>
        </div>
      )}

      {prediction.length > 0 && (
        <div className="result-card">
          <h3>Prediction Results</h3>

          {prediction.map((p, index) => (
            <div key={index} className="result-row">
              <span className="result-label">{p.className}</span>
              <span className="result-value">{p.probability}</span>
            </div>
          ))}
        </div>
      )}

      {/* ▼ CALORIE RESULT SECTION ▼ */}
      {calorieResult && (
        <div className="result-card" style={{ borderLeft: "4px solid #4ade80" }}>
          <h3>Calories Information</h3>
          <p style={{ fontSize: "1.3rem", marginTop: "10px" }}>
            <strong>{calorieResult.fruit}</strong> =  
            <span style={{ color: "#4ade80" }}> {calorieResult.calories} kcal</span>  
            per 100g
          </p>
        </div>
      )}
    </div>
  );
}
