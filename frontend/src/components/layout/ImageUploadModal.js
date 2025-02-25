import React, { useState } from 'react';
import axios from 'axios';
import ReactModal from 'react-modal';

import Button from '../common/Button';

ReactModal.setAppElement('#root');

const ImageUploadModal = ({ isOpen, onRequestClose}) => {
  const [selectedImage, setSelectedImage] = useState(false);
  const [previewImage, setPreviewImage] = useState(false);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedImage(file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleUpload = () => {
    if (!selectedImage) {
      alert('이미지를 선택해주세요.');
      return;
    }

    const formData = new FormData();
    formData.append('image', selectedImage);

    try{axios.post('http://localhost:8000/api/users/image/', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        withCredentials: true,
      })
      onRequestClose(); // 업로드 성공 후 모달 닫기
    }catch (error) {
      alert('이미지 업로드 실패: ' + error.response.data.error);
    }
  };

  return (
    <ReactModal
      isOpen={isOpen} onRequestClose={onRequestClose} contentLabel="Image Upload Modal"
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
      <input type="file" accept="image/*" onChange={handleImageChange} id="profile_image"/>
      {previewImage && <image src={previewImage} alt="Image Preview" 
                        style={{ width:'300px',
                                 maxWidth: '100%',
                                 height: '300px', 
                                 marginTop: '20px' }} />
      }
      <Button label="Upload" onClick={ handleUpload }/>
    </ReactModal>
  );
};

export default ImageUploadModal;
