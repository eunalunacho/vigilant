import React, { useEffect, useState } from 'react';
import Modal from 'react-modal';
import styled from 'styled-components';
import { GoogleMap, LoadScript, MarkerF } from '@react-google-maps/api';

// WebSocket 서버 주소
const FIRE_SOCKET_URL = 'wss://your-fire-alert-websocket.com';
const ACCIDENT_SOCKET_URL = 'wss://your-accident-alert-websocket.com';

// Styled Components
const ModalContainer = styled.div`
  width: 375px;
  height: 300px;
  padding: 15px;
  background: white;
  border-radius: 6px;
  outline: 1px solid rgba(0, 0, 0, 0.10);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 9px;
`;

const Title = styled.h2`
  color: ${({ alertType }) => (alertType === 'fire' ? '#A92525' : '#E06923')}; // 동적 색상 변경
  font-size: 21px;
  font-weight: 700;
`;

const MapContainer = styled.div`
  width: 100%;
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

Modal.setAppElement('#root');

const EmergencyModal = ({ isOpen, closeModal }) => {
  const [markerPosition, setMarkerPosition] = useState({ lat: 37.541574, lng: 127.079204 });
  const [alertType, setAlertType] = useState(null); // 'fire' 또는 'accident'

  useEffect(() => {
    if (!isOpen) return;

    const fireSocket = new WebSocket(FIRE_SOCKET_URL);
    const accidentSocket = new WebSocket(ACCIDENT_SOCKET_URL);

    fireSocket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.fire_detected) {
        setMarkerPosition(data.coordinates);
        setAlertType('fire');
      }
    };

    accidentSocket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.accident_reported) {
        setMarkerPosition(data.coordinates);
        setAlertType('accident');
      }
    };

    return () => {
      fireSocket.close();
      accidentSocket.close();
    };
  }, [isOpen]);

  return (
    <Modal isOpen={isOpen} onRequestClose={closeModal} style={ModalContainer}>
      <Title alertType={alertType}>{alertType === 'fire' ? '🔥 Fire Alert!' : '🚨 Accident Reported!'}</Title>

      {/* Google Map */}
      <MapContainer>
        <LoadScript googleMapsApiKey={process.env.REACT_APP_GOOGLE_MAPS_API_KEY}>
          <GoogleMap mapContainerStyle={{ width: '100%', height: '100%' }} center={markerPosition} zoom={15}>
            <MarkerF position={markerPosition} />
          </GoogleMap>
        </LoadScript>
      </MapContainer>

      <PrimaryButton alertType={alertType} onClick={closeModal}>
        {alertType === 'fire' ? 'Fire Details' : 'Accident Details'}
      </PrimaryButton>
    </Modal>
  );
};

export default EmergencyModal;