import React, { useState, useEffect, useContext, InfoWindowF } from 'react';
import { useLocation } from 'react-router-dom';
import { GoogleMap, LoadScript, MarkerF, Polygon } from '@react-google-maps/api';
import { ProjectContext } from '../../context/ProjectContext';
import { CCTVContext } from '../../context/CCTVContext';

// import defaultAvatar from '../../assets/image/default-avatar.jpg';
// import WorkerItem from '../common/WorkerItem';

const apiKey = process.env.REACT_APP_GOOGLE_MAPS_API_KEY;

const containerStyle = {
  width: '100%',
  height: '100vh',
};

const FieldMapContainer = () => {
  const [currentPosition, setCurrentPosition] = useState(null);
  const [map, setMap] = useState(null);
  const location = useLocation();
  const [selectedWorker, setSelectedWorker] = useState({});

  const { fieldData, workers } = useContext(ProjectContext);
  const { cctvs } = useContext(CCTVContext);

  useEffect(() => {
    if (location.pathname.startsWith('/FieldMap/') && navigator.geolocation &&
      fieldData?.polygon_path?.length > 0 && map) {

      const latitudes = fieldData.polygon_path.map((point) => point.lat);
      const longitudes = fieldData.polygon_path.map((point) => point.lng);

      const averageLat = latitudes.reduce((sum, lat) => sum + lat, 0) / latitudes.length;
      const averageLng = longitudes.reduce((sum, lng) => sum + lng, 0) / longitudes.length;

      setCurrentPosition({ lat: averageLat, lng: averageLng });

      const bounds = new window.google.maps.LatLngBounds();

      fieldData.polygon_path.forEach((point) => {
        bounds.extend(point);
      });

      map.fitBounds(bounds);
    }
  }, [location.pathname, fieldData, map]);

  const handleMarkerClick = (worker) => {
    setSelectedWorker(worker);
    console.log(worker);
  };

  return (
    <LoadScript googleMapsApiKey={apiKey}>
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={currentPosition}
        zoom={10}
        onLoad={(mapInstance) => setMap(mapInstance)}
      >
        {fieldData?.polygon_path?.length > 0 && (
          <Polygon path={fieldData.polygon_path} options={{ strokeColor: 'blue', fillColor: "lightblue", fillOpacity: 0.2 }} />
        )}
        {fieldData?.sections?.length > 0 &&
          fieldData.sections.map((section, index) => (
            <Polygon
              key={index}
              path={section.polygon_path}
              options={{ strokeColor: 'green', fillColor: "lightgreen", fillOpacity: 0.2 }}
            />
          ))}

        {cctvs?.length > 0 && cctvs.map((cctv, index) => (
          <MarkerF
            key={index}
            position={cctv.cctv_location}
            onClick={() => handleMarkerClick(cctv)}
            icon={{
              url: `http://maps.google.com/mapfiles/ms/icons/blue-dot.png`, // 기본 빨간색 마커
            }}
          />
        ))}

        {workers?.length > 0 && workers.map((worker, index) => (
          <MarkerF
            key={index}
            position={worker.location}
            onClick={() => handleMarkerClick(worker)}
            icon={{
              url: `http://maps.google.com/mapfiles/ms/icons/red-dot.png`, // 기본 빨간색 마커
            }}
          />
        ))} 

        {/* {selectedWorker && (
          <InfoWindowF position={selectedWorker.location} onCloseClick={() => setSelectedWorker(null)}>
            <div>
              <WorkerItem full_name={selectedWorker.full_name} section={selectedWorker.section} steps={selectedWorker.steps} heart_rate={selectedWorker.heart_rate} image_url={selectedWorker.image_url} />
            </div>
          </InfoWindowF>
        )} */}
      </GoogleMap>
    </LoadScript>
  );
};

export default FieldMapContainer;