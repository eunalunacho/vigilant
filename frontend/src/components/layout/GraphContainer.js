import React from 'react';
import styled from 'styled-components';

const SectionBox = styled.div`
  width: 100%;
  height: 350px;
  padding: 20px;
  border: 1px solid rgba(0, 0, 0, 0.10);
  border-radius: 6px;
  display: flex;
  flex-direction: cloumn;
  align-items: center; 
  justify-content: space-between;
  box-sizing: border-box; 
`;

const Description = styled.div`
  color: rgba(0, 0, 0, 0.50);
  font-size: 16px;
`;

const Title = styled.div`
  color: black;
  font-size: 24px;
`;

const GraphContainer = ({ name, description, children}) => {
  return (
    <SectionBox>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', width: '100%' }}>
        <Title>{name}</Title>
        <Description>{description}</Description>
        {children}
      </div>
    </SectionBox>
  );
};

export default GraphContainer;
