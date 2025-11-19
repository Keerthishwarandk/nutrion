import { useRef } from "react";
import Webcam from "react-webcam";

export default function CameraCapture({ onImageCapture }) {
  const webcamRef = useRef(null);

  const capture = () => {
    const imageSrc = webcamRef.current.getScreenshot();
    onImageCapture(imageSrc);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Camera Capture</h2>

      <Webcam
        audio={false}
        ref={webcamRef}
        screenshotFormat="image/jpeg"
        width={300}
      />

      <br />
      <button onClick={capture} style={{ marginTop: "10px" }}>
        Capture Image
      </button>
    </div>
  );
}
