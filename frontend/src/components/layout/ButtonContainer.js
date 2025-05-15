import React from 'react';
import styled from 'styled-components';

const ButtonGroup = styled.div`
  display: flex; 
  flex-direction: row; 
  align-items: flex-start;
  gap: 8px; 
  width: ${({ width }) => width || '100%'};
  justify-content: ${({ rightAlign }) => (rightAlign ? 'flex-end' : 'center')};
`;

const ButtonContainer = ({ children, width, rightAlign = false }) => {
  return (
    <ButtonGroup width={width} rightAlign={rightAlign}>
      {children}
    </ButtonGroup>
  );
};

export default ButtonContainer;
