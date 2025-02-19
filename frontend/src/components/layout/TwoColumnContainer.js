import React from 'react';
import styled from 'styled-components';

const StyledContainer = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 20px; // Section 간의 간격을 20px로 설정
`;

const TwoColumnContainer = ({ children }) => {
  return <StyledContainer>{children}</StyledContainer>;
};

export default TwoColumnContainer;
