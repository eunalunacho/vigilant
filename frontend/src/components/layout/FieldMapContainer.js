import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';

const containerStyle = {
  width: '100%',
  height: '100vh',
};

const defaultCenter = {
  lat: 0,
  lng: 0,
};

const FieldMapContainer = () => {
  const [currentPosition, setCurrentPosition] = useState(defaultCenter);
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === '/FieldMap/')
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        setCurrentPosition({
          lat: latitude,
          lng: longitude,
        });
      });
    }, [location.pathname]);

  return (
    <LoadScript googleMapsApiKey="AIzaSyCuEJhyv5N1zWh-PQW8RLecdim8rbd_2i4">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={currentPosition}
        zoom={10} // Zoom in to show the current location clearly
      >
        <Marker position={currentPosition} />
      </GoogleMap>
    </LoadScript>
  );
};

export default FieldMapContainer;
