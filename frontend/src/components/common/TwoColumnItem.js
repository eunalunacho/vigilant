import React from 'react';
import styled from 'styled-components';

const StyledItem = styled.div`
  flex: 1 1 calc(50% - 20px); // 2열로 배치하고 간격을 뺀 50%
  box-sizing: border-box; // 박스 크기 계산 방식을 적용
`;

const TwoColumnItem = ({ children }) => {
  return <StyledItem>{children}</StyledItem>;
};

export default TwoColumnItem;
