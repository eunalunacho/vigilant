import React, { createContext, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';

const UserInfoContext = createContext();

const UserInfoProvider = ({ children }) => {
  const [user, setUser] = useState({
    full_name: '',
    role: '',
    image_url: '',
  });

  const [errors, setErrors] = useState({
    username: false,
    password: false,
    role: false,
  });

  const [userDevice, setUserDevice] = useState({
    device_name: '',
    battery: '',
  }); 

  const [userData, setData] = useState({
    steps: '',
    heart_rate: '',
  }); 

  const [stepsData, setStepsData] = useState([]); 
  const location = useLocation();

  useEffect(() => {
    if(location.pathname in ['/UserDevice', '/EditProfile', '/ManagerProject']){
      fetchUserInfo();
      fetchUserDeviceInfo();
    }
  }, [location]);

  useEffect(() => {
    if(location.pathname === '/WorkerInfo'){
      fetchUserInfo();
      fetchUserDeviceInfo();
      fetchUserHealthData();
      fetchStepsData();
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
        console.error('Error fetching user info:', error.message);
        if (error.response) {
          console.error('Response data:', error.response.data);
          console.error('Status code:', error.response.status);
        }
        setUser({
          full_name: 'Jane Doe',
          role: 'manager',
          image_url: '',
        });
      }
    };    

    // 기기 정보 가져오기
    const fetchUserDeviceInfo = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/devices/', {
          withCredentials: true,
        });
        setUserDevice({
          device_name: response.data.device_name,
          battery: response.data.battery,
        });
      } catch (error) {
        console.error('Error fetching device info:', error);
        // 임시 데이터 설정
        setUserDevice({
          device_name: 'Device A',
          battery: '100%',
        });
      }
    };

    const fetchUserHealthData = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/device/', {
          withCredentials: true,
        });
        setData({
          steps: response.data.steps,
          heart_rate: response.data.heart_rate,
        });
      } catch (error) {
        console.error('Error fetching user data:', error);
        // 임시 데이터 설정
        setData({
          steps: '1234',
          heart_rate: '80',
        });
      }
    };

    const fetchStepsData = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/user/steps/', {
          withCredentials: true,
        });
        
        const stepsData = response.data.map((item) => ({
          date: item.date,
          steps: item.steps,
        })).slice(-10);  // 최근 10일간의 데이터만 사용
        setStepsData(stepsData);
      } catch (error) {
        console.error('Error fetching steps data:', error);
        // 임시 데이터 설정
        setStepsData([
          { "date": "2023-09-01", "steps": 4567 },
          { "date": "2023-09-02", "steps": 1234 },
          { "date": "2023-09-03", "steps": 7890 },
          { "date": "2023-09-04", "steps": 5678 },
          { "date": "2023-09-05", "steps": 2345 },
          { "date": "2023-09-06", "steps": 3456 },
          { "date": "2023-09-07", "steps": 6789 },
          { "date": "2023-09-08", "steps": 1234 },
          { "date": "2023-09-09", "steps": 8901 },
          { "date": "2023-09-10", "steps": 4567 }
        ]);
      }
    };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setErrors({ ...errors, [id]: value === '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
  };

  return (
    <UserInfoContext.Provider
      value={{
        errors,
        user,
        userDevice,
        userData,
        stepsData,
        handleChange,
        handleSubmit,
      }}
    >
      {children}
    </UserInfoContext.Provider>
  );
};

export { UserInfoContext, UserInfoProvider };
