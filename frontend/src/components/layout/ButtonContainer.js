import React from 'react';
import styled from 'styled-components';

const ButtonGroup = styled.div`
  display: flex; 
  flex-direction: row; 
  align-items: flex-start;
  gap: 8px; 
  width: ${({ width }) => width || '100%'}; /* width 속성을 전달받아 적용 */
  justify-content: center;
`;

const ButtonContainer = ({ children, width }) => {
  return (
    <ButtonGroup width={width}>
        {children}
    </ButtonGroup>
  );
};

export default ButtonContainer;
