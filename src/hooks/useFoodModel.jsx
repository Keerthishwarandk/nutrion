import { useEffect, useState } from "react";
import * as tflite from "@tensorflow/tfjs-tflite";

export default function useFoodModel() {
  const [model, setModel] = useState(null);
  const [labels, setLabels] = useState([]);

  useEffect(() => {
    async function loadModel() {
      const loadedModel = await tflite.loadTFLiteModel("/models/food_model.tflite");
      setModel(loadedModel);

      // Load labels file
      const text = await fetch("/models/labels.txt").then(res => res.text());
      setLabels(text.trim().split("\n"));
    }

    loadModel();
  }, []);

  return { model, labels };
}
