import React, { useEffect, useState } from 'react';
import ReactModal from 'react-modal';
import styled from 'styled-components';
import { GoogleMap, LoadScript, MarkerF } from '@react-google-maps/api';

import ButtonContainer from './ButtonContainer';

// WebSocket 서버 주소
// const FIRE_SOCKET_URL = 'wss://your-fire-alert-websocket.com';
// const ACCIDENT_SOCKET_URL = 'wss://your-accident-alert-websocket.com';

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

  useEffect(() => {
    if (!isOpen) return;

    // const fireSocket = new WebSocket(FIRE_SOCKET_URL);
    // const accidentSocket = new WebSocket(ACCIDENT_SOCKET_URL);

    // fireSocket.onmessage = (event) => {
    //   const data = JSON.parse(event.data);
    //   if (data.fire_detected) {
    //     setMarkerPosition(data.coordinates);
    //     setAlertType('fire');
    //   }
    // };

    // accidentSocket.onmessage = (event) => {
    //   const data = JSON.parse(event.data);
    //   if (data.accident_reported) {
    //     setMarkerPosition(data.coordinates);
    //     setAlertType('accident');
    //   }
    // };

    // 테스트용 수동 트리거 추가
    setTimeout(() => {
      // 화재 알림 테스트
      setMarkerPosition({ lat: 37.541574, lng: 127.079204 });
      setAlertType('fire');
    }, 1000);

    return () => {
      // fireSocket.close();
      // accidentSocket.close();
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