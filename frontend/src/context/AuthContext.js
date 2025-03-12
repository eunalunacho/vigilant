import React, { createContext, useState, useEffect} from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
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

  const [csrfToken, setCsrfToken] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const fetchCsrfToken = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/csrf/', {
        withCredentials: true,
      });
      setCsrfToken(response.data.csrfToken);
    } catch (error) {
      console.error('Error fetching CSRF token:', error);
    }
  };

  // 사용자 정보를 가져오는 useEffect
  useEffect(() => {
    if (location.pathname === '/LogIn') { 
      fetchCsrfToken();
      fetchUserInfo();
    }
  }, [location]);

  const fetchUserInfo = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/users/', {
        withCredentials: true,
      });
      setUser({
        full_name: response.data.full_name,
        role: response.data.role,
        image_url: response.data.image_url,
      });
    } catch (error) {
      console.error('Error fetching user info:', error);
    }
  };

  // 폼 필드 값 변경 핸들러
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [id]: value }));
    setErrors((prevErrors) => ({ ...prevErrors, [id]: !value }));
  };

  // 역할 선택 핸들러
  const handleRoleClick = (selectedRole) => {
    setFormData((prevData) => ({ ...prevData, role: selectedRole }));
    setErrors((prevErrors) => ({ ...prevErrors, role: false }));
  };

  // 로그인 폼 제출 핸들러
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.username && formData.password && formData.role) {
      try {
        const response = await axios.post(
          'http://localhost:8000/api/users/login/',
          {
            username: formData.username,
            password: formData.password,
            role: formData.role,
          },
          {
            withCredentials: true,
            headers: {
              'X-CSRFToken': csrfToken, // CSRF 토큰 헤더에 추가
            },
          }
        );

        setUser({
          full_name: response.data.full_name,
          role: response.data.role,
          image_url: response.data.image_url,
        });

        // 역할에 따라 이동
        if (response.data.role === 'manager') {
          navigate('/ManagerProject');
        } else if (response.data.role === 'worker') {
          navigate('/UserDevice');
        }
      } catch (error) {
        alert('Error: ' + (error.response?.data?.error || 'An error occurred'));
      }
    } else {
      alert('Please fill out all fields.');
    }
  };

  // 로그아웃 핸들러
  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:8000/api/users/logout/', null, {
        withCredentials: true,
      });
      setUser({
        full_name: '',
        role: '',
        image_url: '',
      });
      alert('Logged out successfully');
      navigate('/LogIn');
    } catch (error) {
      alert('Error: ' + (error.response?.data?.error || 'An error occurred'));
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
