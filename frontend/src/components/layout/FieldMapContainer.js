import React, { useState, useEffect, useContext } from 'react';
import { useLocation } from 'react-router-dom';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';
import { ProjectContext } from '../../context/ProjectContext';  

const containerStyle = {
  width: '100%',
  height: '100vh',
};

const center = {
  lat: 0,
  lng: 0,
};

const FieldMapContainer = () => {
  const [currentPosition, setCurrentPosition] = useState(center);
  const [map, setMap] = useState(null);
  const location = useLocation();

  useEffect(() => {
    if (location.pathname.startsWith('/FieldMap/')) {
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        setCurrentPosition({
          lat: latitude,
          lng: longitude,
        });
        
        if (map) {
          map.panTo({ lat: latitude, lng: longitude }); // Correctly pan to the new position
        } else {
          console.warn("Map instance is not ready yet.");
        }
      });
    }
  }, [location.pathname, map]); // Add `map` to dependencies

  return (
    <LoadScript googleMapsApiKey="AIzaSyCuEJhyv5N1zWh-PQW8RLecdim8rbd_2i4">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={currentPosition}
        zoom={10}
        onLoad={(mapInstance) => setMap(mapInstance)}
      >
        <Marker position={currentPosition} />
      </GoogleMap>
    </LoadScript>
  );
};

export default FieldMapContainer;
