import React from 'react';
import styled from 'styled-components';

const Item = styled.div`
  flex: 1 1 calc(33.33% - 20px); // 2열로 배치하고 간격을 뺀 50%
`;

const ThreeColumnItem = ({ children }) => {
  return <Item>{children}</Item>;
};

export default ThreeColumnItem;
