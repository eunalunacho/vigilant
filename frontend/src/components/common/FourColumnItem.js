import React from 'react';
import styled from 'styled-components';

const StyledItem = styled.div`
  flex: 1 1 calc(25% - 15px); // 4열로 배치하고 간격을 뺀 25%
  box-sizing: border-box;
`;

const FourColumnItem = ({ children }) => {
  return <StyledItem>{children}</StyledItem>;
};

export default FourColumnItem;