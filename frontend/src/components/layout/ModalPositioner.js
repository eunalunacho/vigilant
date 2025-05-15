import React from 'react';
import styled from 'styled-components';

// 스타일드 컴포넌트로 포지셔닝
const Positioner = styled.div`
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 1000;

  @media (max-width: 768px) {
    bottom: 10px;
    right: 10px;
    width: 90vw;
    max-width: 375px;
  }
`;

const ModalPositioner = ({ children }) => {
  return <Positioner>{children}</Positioner>;
};

export default ModalPositioner;
