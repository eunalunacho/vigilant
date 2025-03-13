import React, { createContext, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { axiosInstance } from '../utils/api';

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

  const [stepsData, setStepsData] = useState({
    steps: '',
  }); 

  const [heartRateData, setHeartRateData] = useState({
    heart_rate: '',
  }); 

  const [stepsSequenceData, setStepsSequenceData] = useState([]);

  const location = useLocation();

  useEffect(() => {
    if(location.pathname in ['/UserDevice', '/EditProfile', '/ManagerProject']){
      fetchUserInfo();
      fetchUserDeviceInfo();
    }
  }, [location.pathname]);

  useEffect(() => {
    if(location.pathname === '/WorkerInfo'){
      fetchUserInfo();
      fetchUserDeviceInfo();
      fetchHearthRateData();
      fetchStepsData();
      fetchStepsSequenceData();
    }
  }, [location.pathname]);

    const fetchUserInfo = async () => {
      try {
        const response = await axiosInstance.get('/api/users/');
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
        const response = await axiosInstance.get('/api/devices/');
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

    const fetchStepsData = async () => {
      try {
        const response = await axiosInstance.get('/api/fieldstaff/steps/');
        setStepsData({
          steps: response.data.steps,
        });
      } catch (error) {
        console.error('Error fetching user data:', error);
        // 임시 데이터 설정
        setStepsData({
          steps: '1234',
        });
      } 
    };

    const fetchHearthRateData = async () => {
      try {
        const response = await axiosInstance.get('/api/fieldstaff/heartRate/');
        setHeartRateData({
          heart_rate: response.data.heart_rate,
        });
      } catch (error) {
        console.error('Error fetching user data:', error);
        // 임시 데이터 설정
        setHeartRateData({
          heart_rate: '80',
        });
      } 
    };

    const fetchStepsSequenceData = async () => {
      try {
        const response = await axiosInstance.get('/api/fieldstaff/stepsSequence/');
        
        const stepsSequenceData = response.data.map((item) => ({
          date: item.date,
          steps: item.steps,
        })).slice(-10);  // 최근 10일간의 데이터만 사용
        setStepsSequenceData(stepsSequenceData);
      } catch (error) {
        console.error('Error fetching steps data:', error);
        // 임시 데이터 설정
        setStepsSequenceData([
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
        userDevice,
        user,
        stepsData,
        heartRateData,
        stepsSequenceData,
        handleChange,
        handleSubmit,
      }}
    >
      {children}
    </UserInfoContext.Provider>
  );
};

export { UserInfoContext, UserInfoProvider };
