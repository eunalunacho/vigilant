import styled from 'styled-components';

const StyledThreeColumnContainer = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 20px; // 열 간의 간격을 설정
`;

const ThreeColumnContainer = ({ children }) => {
  return (
    <StyledThreeColumnContainer>
      {children}
    </StyledThreeColumnContainer>
  );
};

export default ThreeColumnContainer;