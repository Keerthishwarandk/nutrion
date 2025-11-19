export default function ImageUploader({ onImageSelect }) {
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);
    onImageSelect(imageUrl);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Upload an Image</h2>

      <input type="file" accept="image/*" onChange={handleImageUpload} />
    </div>
  );
}
