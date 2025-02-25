import React, { createContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

// 컨텍스트 객체 생성
const SignUpContext = createContext();

// 프로바이더 컴포넌트
const SignUpProvider = ({ children }) => {
  const [formData, setFormData] = useState({
    full_name: '',
    phone_number: '',
    birth_year: '', 
    birth_month: '', 
    birth_day: '',
    username: '',
    password: '',
    confirm_password: '',
    role: '',
  });

  const [errors, setErrors] = useState({
    full_name: false,
    phone_number: false,
    username: false,
    password: false,
    confirm_password: false,
    role: false,
    birth_date: false,
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const navigate = useNavigate();

  const navigateTo = (path) => {
    navigate(path);
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
    setErrors({ ...errors, [id]: value === '' });
  };

  const handleDateChange = (e) => { 
    const { id, value } = e.target; 
    setFormData({ ...formData, [id]: value }); 
    setErrors({ ...errors, birth_date: !formData.birth_year || !formData.birth_month || !formData.birth_day }); 
  };

  const handlePasswordChange = (e) => {
    const { value } = e.target;
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    setFormData({ ...formData, password: value });
    setErrors({ ...errors, password: !passwordPattern.test(value) });
  };

  const handleconfirm_passwordChange = (e) => {
    const { value } = e.target;
    setFormData({ ...formData, confirm_password: value });
    setErrors({ ...errors, confirm_password: value !== formData.password });
  };

  const handleRoleClick = (selectedRole) => {
    setFormData({ ...formData, role: selectedRole });
    setErrors({ ...errors, role: false });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (
      formData.full_name &&
      formData.birth_year && 
      formData.birth_month && 
      formData.birth_day &&
      formData.phone_number &&
      formData.username &&
      passwordPattern.test(formData.password) &&
      formData.password === formData.confirm_password &&
      formData.role
    ) {
      try {
        const response = await axios.post('http://localhost:8000/users/register/', {
          full_name: formData.full_name,
          birth_date: `${formData.birth_year}-${formData.birth_month}-${formData.birth_day}`,
          phone_number: formData.phone_number,
          username: formData.username,
          password: formData.password,
          role: formData.role,
        }, { withCredentials: true });
        navigateTo('/Login');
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
    <SignUpContext.Provider
      value={{
        formData,
        errors,
        loading,
        message,
        handleChange,
        handleDateChange,
        handlePasswordChange,
        handleconfirm_passwordChange,
        handleRoleClick,
        handleSubmit,
      }}
    >
      {children}
    </SignUpContext.Provider>
  );
};

export { SignUpContext, SignUpProvider };
