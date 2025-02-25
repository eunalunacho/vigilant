import React, { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    role: '',
  });

  const [errors, setErrors] = useState({
    username: false,
    password: false,
    role: false,
  });

  const [user, setUser] = useState({
    full_name: '',
    role: '',
    image_url: '',
  });

  const navigate = useNavigate();

  const navigateTo = (path) => {
    navigate(path);
  };

  useEffect(() => {
    // 사용자 정보 가져오기
    const fetchUserInfo = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/users/',{
          withCredentials: true,
        });
        setUser({
          full_name: response.data.full_name,
          role: response.data.role,
          image_url: response.data.image_url,
        });
      } catch (error) {
        console.error('Error fetching user info:', error);
        // 임시 데이터 설정
        setUser({
          full_name: 'Jane Doe',
          role: 'manager',
          image_url: '',
        });
      }
    };

    fetchUserInfo();
  }, []);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
    setErrors({ ...errors, [id]: !value });
  };

  const handleRoleClick = (selectedRole) => {
    setFormData({ ...formData, role: selectedRole });
    setErrors({ ...errors, role: false });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.username && formData.password && formData.role) {
      try {
        const response = await axios.post('http://localhost:8000/api/users/login/', {
          username: formData.username,
          password: formData.password,
          role: formData.role,
        }, {
          withCredentials: true,
        });
        setUser({
          username: response.data.name,
          role: response.data.role,
          image_url: response.data.image_url,
        });
        if (response.data.role === 'manager') {
          navigateTo('/ManagerProject');
        } else if (response.data.role === 'worker') {
          navigateTo('/UserDevice');
        }
      } catch (error) {
        alert('Error: ' + error.response.data.error);
      }
    } else {
      alert('Please fill out all fields.');
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:8000/api/users/logout/', null, {
        withCredentials: true,
      });
      setUser(null);
      alert('Logged out successfully');
      navigateTo('/LogIn');
    } catch (error) {
      alert('Error: ' + error.response.data.error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        formData,
        errors,
        user,
        handleChange,
        handleRoleClick,
        handleSubmit,
        handleLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext, AuthProvider };
