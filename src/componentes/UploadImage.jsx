import React, { useState } from 'react';

function UploadImage() {
  const [image, setImage] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div style={styles.container}>
      <h3>Sube una imagen</h3>
      <input type="file" accept="image/*" onChange={handleImageChange} />
      {image && (
        <div style={styles.preview}>
          <p>Vista previa:</p>
          <img src={image} alt="Preview" style={styles.img} />
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: '20px',
  },
  preview: {
    marginTop: '10px',
  },
  img: {
    maxWidth: '300px',
    maxHeight: '300px',
    border: '1px solid #ccc',
  }
};

export default UploadImage;