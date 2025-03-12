import React, { createContext, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';

const DeviceContext = createContext();

const DeviceProvider = ({ children }) => {
  const [devices, setDevices] = useState([]);
  const location = useLocation();

  useEffect(() => {
    if(location.pathname === '/UserDevice'){
      fetchDevices();
    }
  }, [location]);

  const fetchDevices = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/devices/',{
        withCredentials: true,
      });
      setDevices(response.data.devices);
    } catch (error) {
      console.error('Error fetching devices:', error);
      // 임시 데이터 설정
      setDevices([
        { device_name: 'Device B', battery: '80%' },
        { device_name: 'Device C', battery: '65%' },
        { device_name: 'Device D', battery: '45%' },
        { device_name: 'Device D', battery: '45%' },
        { device_name: 'Device D', battery: '45%' },
        { device_name: 'Device D', battery: '45%' },
      ]);
    }
  };

  return (
    <DeviceContext.Provider value={{ devices }}>
      {children}
    </DeviceContext.Provider>
  );
};

export { DeviceContext, DeviceProvider };
