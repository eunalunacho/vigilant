import React, { useContext, useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { GoogleMap, LoadScript, Marker, StandaloneSearchBox, Polygon } from '@react-google-maps/api';
import { ProjectContext } from '../../context/ProjectContext'

const containerStyle = {
  width: '100%',
  height: '500px',
};

const center = {
  lat: 0,
  lng: 0,
};

const MapPolyComponent = () => {
  const [currentPosition, setCurrentPosition] = useState(center);
  const [searchBox, setSearchBox] = useState(null);
  const [map, setMap] = useState(null);
  const [path, setPath] = useState([]);
  const { setPolygonPath } = useContext(ProjectContext);
  const location = useLocation();

  const onLoad = (ref) => setSearchBox(ref);
  const onPlacesChanged = () => {
    const places = searchBox.getPlaces();
    if (places.length > 0) {
      const place = places[0];
      const location = place.geometry.location;
      setCurrentPosition({
        lat: location.lat(),
        lng: location.lng(),
      });
      map.panTo(location);
    }
  };

  const handleMapClick = useCallback((event) => {
    setPath((currentPath) => {
      const newPath = [...currentPath, { lat: event.latLng.lat(), lng: event.latLng.lng() }];
      setPolygonPath(newPath); // 폴리곤 경로 설정 함수 호출
      return newPath;
    });
  }, [setPolygonPath]);

  useEffect(() => {
    if (location.pathname === '/CreateProject/' ||
      location.pathname === '/CreateSection/') {
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        setCurrentPosition({
          lat: latitude,
          lng: longitude,
        });
      });
    }
  }, [location.pathname]);

  return (
    <LoadScript googleMapsApiKey="AIzaSyCuEJhyv5N1zWh-PQW8RLecdim8rbd_2i4" libraries={['places']}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
        <StandaloneSearchBox
          onLoad={onLoad}
          onPlacesChanged={onPlacesChanged}
        >
          <input
            type="text"
            placeholder="Search for a location"
            style={{
              width: '700px',
              padding: '8px 12px',
              border: '1px solid rgba(0, 0, 0, 0.10)',
              borderRadius: '6px',
            }}
          />
        </StandaloneSearchBox>
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={currentPosition}
          zoom={10}
          onClick={handleMapClick}
          onLoad={(mapInstance) => setMap(mapInstance)}
        >
          <Marker position={currentPosition} />
          <Polygon
            path={path}
            options={{
              fillColor: "lightblue",
              fillOpacity: 0.4,
              strokeColor: "blue",
              strokeOpacity: 0.8,
              strokeWeight: 2,
              clickable: true,
              editable: true,
              draggable: true,
            }}
          />
        </GoogleMap>
      </div>
    </LoadScript>
  );
};

export default MapPolyComponent;
