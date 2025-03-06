import React, { useState } from 'react';
import axios from 'axios';
import ReactModal from 'react-modal';

import Button from '../common/Button';
import FileUploadButton from '../common/FileUploadButton';

ReactModal.setAppElement('#root');

const ImageUploadModal = ({ isOpen, onRequestClose }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [fileName, setFileName] = useState("");

  const handleImageChange = (event) => {
    const file = event.target.files && event.target.files[0];
    if (file) {
      setFileName(file.name);
      setSelectedImage(file);
      setPreviewImage(URL.createObjectURL(file));
    } else {
      console.error('No file selected or event target is undefined.');
    }
  };

  const handleUpload = async () => {
    if (!selectedImage) {
      alert('Please Select an Image.');
      return;
    }

    const formData = new FormData();
    formData.append('image', selectedImage);

    try {
      await axios.post('http://localhost:8000/api/users/image/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        withCredentials: true,
      });
      onRequestClose(); // Close the modal after successful upload
    } catch (error) {
      alert('Image Upload Failed: ' + (error.response?.data?.error || 'An error occurred'));
    }
  };

  return (
    <ReactModal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      contentLabel="Image Upload Modal"
      style={{
        overlay: { backgroundColor: 'rgba(0, 0, 0, 0.75)' },
        content: {
          color: 'black',
          width: '400px',
          height: '400px',
          margin: 'auto',
        },
      }}
    >
      <h2>Upload Profile Image</h2>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
        <FileUploadButton onChange={handleImageChange} fileName={fileName} id="profile_image" />
        {previewImage && (
          <img
            src={previewImage}
            alt="Image Preview"
            style={{
              width: '300px',
              maxWidth: '100%',
              height: '300px',
              marginTop: '20px',
            }}
          />
        )}
        <Button label="Upload" onClick={handleUpload} />
      </div>
    </ReactModal>
  );
};

export default ImageUploadModal;
