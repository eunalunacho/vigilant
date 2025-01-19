import React, { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [formData, setFormData] = useState({
    userID: '',
    password: '',
    role: '',
  });

  const [errors, setErrors] = useState({
    userID: false,
    password: false,
    role: false,
  });

  const [user, setUser] = useState({
    name: '',
    role: '',
    imageUrl: '',
  });

  const [userDevice, setUserDevice] = useState({
    name: '',
    battery: '',
  }); // 기기 정보 상태 추가

  const navigate = useNavigate();

  useEffect(() => {
    // 사용자 정보 가져오기
    const fetchUserInfo = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/user/');
        setUser({
          name: response.data.name,
          role: response.data.role,
          imageUrl: response.data.imageUrl,
        });
      } catch (error) {
        console.error('Error fetching user info:', error);
        // 임시 데이터 설정
        setUser({
          name: 'Jane Doe',
          role: 'manager',
          imageUrl: '',
        });
      }
    };

    // 기기 정보 가져오기
    const fetchUserDeviceInfo = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/devices/');
        setUserDevice({
          name: response.data.name,
          battery: response.data.battery,
        });
      } catch (error) {
        console.error('Error fetching device info:', error);
        // 임시 데이터 설정
        setUserDevice({
          name: 'Device A',
          battery: '100%',
        });
      }
    };

    fetchUserInfo();
    fetchUserDeviceInfo();
  }, []);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
    setErrors({ ...errors, [id]: value === '' });
  };

  const handleRoleClick = (selectedRole) => {
    setFormData({ ...formData, role: selectedRole });
    setErrors({ ...errors, role: false });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.userID && formData.password && formData.role) {
      try {
        const response = await axios.post('http://localhost:8000/api/login/', {
          userID: formData.userID,
          password: formData.password,
          role: formData.role,
        });
        alert(response.data.message);
        setUser({
          name: response.data.name,
          role: response.data.role,
          imageUrl: response.data.imageUrl,
        });
        navigate('/ManagerHome');
      } catch (error) {
        alert('Error: ' + error.response.data.error);
      }
    } else {
      alert('Please fill out all fields.');
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:8000/api/logout/');
      setUser({
        name: '',
        role: '',
        imageUrl: '',
      });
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
        userDevice, 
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
