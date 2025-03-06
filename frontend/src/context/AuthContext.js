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
        if (error.response) {
          console.error('Response data:', error.response.data);
          console.error('Status code:', error.response.status);
        }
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
          full_name: response.data.full_name,
          role: response.data.role,
          image_url: response.data.image_url,
        });
        useEffect(() => {
          if (user.role === 'manager') {
            console.log('Navigating to /ManagerProject')
            navigate('/ManagerProject');
          } else if (user.role === 'worker') {
            console.log('Navigating to /UserDevice')
            navigate('/UserDevice');
          }
        }, [user.role]); // user.role이 변경될 때 실행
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
      navigate('/LogIn');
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
