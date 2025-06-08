import React, { useEffect, useState, useRef } from 'react';
import ReactModal from 'react-modal';
import styled from 'styled-components';
import { GoogleMap, LoadScript, MarkerF } from '@react-google-maps/api';

import ButtonContainer from './ButtonContainer';

const Title = styled.h2`
  color: ${({ alertType }) => (alertType === 'fire' ? '#A92525' : '#E06923')}; // 동적 색상 변경
  font-size: 21px;
  font-weight: 700;
`;

const MapContainer = styled.div`
  width: 375px;
  height: 180px;
  border-radius: 6px;
`;

const PrimaryButton = styled.button`
  width: 120px;
  padding: 9px;
  background: ${({ alertType }) => (alertType === 'fire' ? '#EED3D3' : '#F6E1CE')}; // 동적 색상 변경
  border-radius: 6px;
  color: ${({ alertType }) => (alertType === 'fire' ? '#A92525' : '#E06923')}; // 동적 색상 변경
  font-size: 12px;
  font-weight: 400;
  border: none;
  cursor: pointer;
`;

const EmergencyModal = ({ isOpen, closeModal }) => {
  const [markerPosition, setMarkerPosition] = useState({ lat: 37.541574, lng: 127.079204 });
  const [alertType, setAlertType] = useState(null); // 'fire' 또는 'accident'
  const wsRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    wsRef.current = new WebSocket('wss://localhost/ws/warning/');
    wsRef.current.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        // type: "fire", "fall", "report"
        if (data.type && data.location) {
          if (data.type === 'fire') {
            setAlertType('fire');
          } else if (data.type === 'fall' || data.type === 'report') {
            setAlertType('accident');
          }
          setMarkerPosition({
            lat: Array.isArray(data.location) ? data.location[0] : 37.541574,
            lng: Array.isArray(data.location) ? data.location[1] : 127.079204,
          });
        }
      } catch (e) {
        console.error('WebSocket message parse error:', e);
      }
    };

    wsRef.current.onerror = (e) => {
      console.error('WebSocket error:', e);
    };

    return () => {
      if (wsRef.current) wsRef.current.close();
    };
  }, [isOpen]);

  return (
    <ReactModal isOpen={isOpen} 
      onRequestClose={closeModal} 
      style={{
        overlay: { backgroundColor: 'rgba(0,0,0,0.3)',},
        content: {
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          top: 'auto',
          left: 'auto',
          width: '375px',
          height: '300px',
          margin: 'auto',
          padding: '5px 20px',
          zIndex: 1000,
        }
      }}>
      <Title alertType={alertType}>{alertType === 'fire' ? '🔥 Fire Alert!' : '🚨 Accident Reported!'}</Title>

      {/* Google Map */}
      <MapContainer>
        <LoadScript googleMapsApiKey={process.env.REACT_APP_GOOGLE_MAPS_API_KEY}>
          <GoogleMap mapContainerStyle={{ width: '100%', height: '100%' }} center={markerPosition} zoom={15}>
            <MarkerF position={markerPosition} />
          </GoogleMap>
        </LoadScript>
      </MapContainer>
      <div style={{ height: '15px' }}></div>

      <ButtonContainer rightAlign={true}>
        <PrimaryButton alertType={alertType} onClick={closeModal}>
          {alertType === 'fire' ? 'Fire Details' : 'Accident Details'}
        </PrimaryButton>
      </ButtonContainer>

    </ReactModal>
  );
};

export default EmergencyModal;