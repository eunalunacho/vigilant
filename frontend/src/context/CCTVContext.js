import React, { createContext, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { axiosInstance } from '../utils/api';

const CCTVContext = createContext();

const CCTVProvider = ({ children }) => {
  const location = useLocation();

  useEffect(() => {
    if(location.pathname.startsWith('/CCTVMonitor/') || location.pathname.startsWith('/FieldMap/')){
      console.log(decodeURIComponent(location.pathname.split('/')[2]))
      fetchCCTVData(decodeURIComponent(location.pathname.split('/')[2]));
    }
  }, [location.pathname]);

  const [cctvData, setCctvData] = useState({
    cctv_name: '',
    cctv_url: '',
    cctv_loctaion: '',
  });

  const [cctvErrors, setCctvErrors] = useState({
      cctv_name: false,
      cctv_url: false,
      cctv_loctaion: false,
  });

  const [message, setMessage] = useState('');
  const [cctvs, setCctvs] = useState([]);

  const cctvURL1 = process.env.REACT_APP_CCTV_CAM1_URL
  const cctvURL2 = process.env.REACT_APP_CCTV_CAM2_URL

  const fetchCCTVData = async (project_name) => {
    try {
      const response = await axiosInstance.get('/api/field/cctvs/',
        { project_name: project_name });
      setCctvs(response.data.cctv_data);
    } catch (error) {
      console.error('Error fetching cctv data:', error);
      // 임시 데이터 설정
      setCctvs([
        {
          "cctv_name": 'College of Engineering',
          "cctv_url": {cctvURL1},
          "cctv_location": {lat: 37.541574, lng: 127.079204}
        },
        {
          "cctv_name": 'Sangheo Laboratory',
          "cctv_url": {cctvURL2},
          "cctv_location": {lat: 37.544378, lng: 127.075185}
        }
      ]);
    }
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setCctvData({ ...cctvData, [id]: value });
    setCctvErrors({ ...cctvErrors, [id]: value === '' });
  };

  const handleSubmitCCTV = async (e) => {
    e.preventDefault();
    if (
      cctvData.cctv_name &&
      cctvData.cctv_url &&
      cctvData.cctv_location
    ) {
      try {
        const response = await axiosInstance.post('/api/field/cctvs/', {
          cctv_name: cctvData.cctv_name,
          cctv_url: cctvData.cctv_url,
          cctv_location: cctvData.cctv_location,
        });
        setMessage(response.data.message);
      } catch (error) {
        setMessage(error.response.data.error);
      }
    } else {
      setMessage('Please fill out all fields correctly.');
    }
    console.log('Form submitted')
  };

  return (
    <CCTVContext.Provider
      value={{
        cctvData,
        cctvErrors,
        cctvs,
        message,
        handleChange,
        handleSubmitCCTV
      }}
    >
      {children}
    </CCTVContext.Provider>
  );
};
  
export { CCTVContext, CCTVProvider };