import React from 'react';
import styled from 'styled-components';
import Button from './Button';

const SectionBox = styled.div`
  width: 100%;
  height: 124px;
  padding: 20px;
  border: 1px solid rgba(0, 0, 0, 0.10);
  border-radius: 6px;
  display: flex;
  flex-direction: row;
  align-items: center; /* Align items to center */
  justify-content: space-between;
  box-sizing: border-box; /* Ensure padding and border are included in the element's total width and height */
`;

const Data = styled.div`
  color: rgba(0, 0, 0, 0.50);
  font-size: 16px;
`;

const Title = styled.div`
  color: black;
  font-size: 24px;
`;

const Item = ({ name, description, onClick, primary, buttonLabel, type, buttonWidth, buttonOnClick }) => {
  return (
    <SectionBox onClick={onClick}>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', width: '100%' }}>
        <Title>{name}</Title>
        <Data>{description}</Data>
      </div>
      {buttonLabel && (
        <Button
          primary={primary}
          label={buttonLabel}
          type={type}
          width={buttonWidth}
          onClick={buttonOnClick}
        />
      )}
    </SectionBox>
  );
};

export default Item;
