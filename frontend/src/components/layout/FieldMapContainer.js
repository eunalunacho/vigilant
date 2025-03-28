import React, { useState, useEffect, useContext } from 'react';
import { useLocation } from 'react-router-dom';
import { GoogleMap, LoadScript, MarkerF, Polygon } from '@react-google-maps/api';
import { ProjectContext } from '../../context/ProjectContext';

import defaultAvatar from '../../assets/image/default-avatar.jpg';

const containerStyle = {
  width: '100%',
  height: '100vh',
};

const FieldMapContainer = () => {
  const [currentPosition, setCurrentPosition] = useState(null);
  const [map, setMap] = useState(null);
  const location = useLocation();

  const { fieldData, workers } = useContext(ProjectContext);


  useEffect(() => {
    if (location.pathname.startsWith('/FieldMap/') && navigator.geolocation &&
    fieldData?.polygon_path?.length > 0 && map) {

      // Calculate bounds based on polygon_path
      const latitudes = fieldData.polygon_path.map((point) => point.lat);
      const longitudes = fieldData.polygon_path.map((point) => point.lng);

      const averageLat = latitudes.reduce((sum, lat) => sum + lat, 0) / latitudes.length;
      const averageLng = longitudes.reduce((sum, lng) => sum + lng, 0) / longitudes.length;

      setCurrentPosition({ lat: averageLat, lng: averageLng });

      const bounds = new window.google.maps.LatLngBounds();

      fieldData.polygon_path.forEach((point) => {
        bounds.extend(point); // Add each point to the bounds
      });

      map.fitBounds(bounds); // Adjust zoom and center to fit the bounds
    }
  }, [location.pathname, fieldData, map]);

  return (
    <LoadScript googleMapsApiKey="AIzaSyCuEJhyv5N1zWh-PQW8RLecdim8rbd_2i4">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={currentPosition}
        zoom={10} // Default zoom level
        onLoad={(mapInstance) => setMap(mapInstance)}
      >
        {fieldData?.polygon_path?.length > 0 && (
          <Polygon path={fieldData.polygon_path} options={{ strokeColor: 'blue', fillColor: "lightblue", fillOpacity: 0.2,}} />
        )}
        {fieldData?.sections?.length > 0 &&
          fieldData.sections.map((section, index) => (
            <Polygon
              key={index}
              path={section.polygon_path}
              options={{ strokeColor: 'green', fillColor: "lightgreen", fillOpacity: 0.2,}}
            />
          ))}
        
        {workers?.length > 0 && workers.map((worker, index) => (
          <MarkerF key={index} position={worker.location} icon={{url: worker.image_url || defaultAvatar, scaledSize: new window.google.maps.Size(30, 30),}} 
          />
        ))}
      </GoogleMap>
    </LoadScript>
  );
};

export default FieldMapContainer;