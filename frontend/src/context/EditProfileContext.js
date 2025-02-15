import React, { createContext, useState } from 'react';
import axios from 'axios';

// 컨텍스트 객체 생성
const EditProfileContext = createContext();

// 프로바이더 컴포넌트
const EditProfileProvider = ({ children }) => {
  const [formData, setFormData] = useState({
    userName: '',
    phoneNumber: '',
    birthYear: '', 
    birthMonth: '', 
    birthDay: '',
    userID: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({
    userName: false,
    phoneNumber: false,
    userID: false,
    password: false,
    confirmPassword: false,
    birthDate: false,
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
    setErrors({ ...errors, [id]: value === '' });
  };

  const handleDateChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
    setErrors({ ...errors, birthDate: !formData.birthYear || !formData.birthMonth || !formData.birthDay });
  };

  const handlePasswordChange = (e) => {
    const { value } = e.target;
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    setFormData({ ...formData, password: value });
    setErrors({ ...errors, password: !passwordPattern.test(value) });
  };

  const handleConfirmPasswordChange = (e) => {
    const { value } = e.target;
    setFormData({ ...formData, confirmPassword: value });
    setErrors({ ...errors, confirmPassword: value !== formData.password });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (
      formData.userName &&
      formData.birthYear && 
      formData.birthMonth && 
      formData.birthDay &&
      formData.phoneNumber &&
      formData.userID &&
      passwordPattern.test(formData.password) &&
      formData.password === formData.confirmPassword
    ) {
      try {
        const response = await axios.put('http://localhost:8000/users/edit', {
          userName: formData.userName,
          birthDate: `${formData.birthYear}-${formData.birthMonth}-${formData.birthDay}`,
          phoneNumber: formData.phoneNumber,
          userID: formData.userID,
          password: formData.password,
        });
        setMessage(response.data.message);
      } catch (error) {
        setMessage(error.response.data.error);
      }
    } else {
      setMessage('Please fill out all fields correctly.');
    }
    console.log('Form submitted');
    setLoading(false);
  };

  return (
    <EditProfileContext.Provider
      value={{
        formData,
        errors,
        loading,
        message,
        handleChange,
        handleDateChange,
        handlePasswordChange,
        handleConfirmPasswordChange,
        handleSubmit,
      }}
    >
      {children}
    </EditProfileContext.Provider>
  );
};

export { EditProfileContext, EditProfileProvider };
