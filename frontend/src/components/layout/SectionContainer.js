import styled from 'styled-components';

const StyledContainer = styled.div`
  width: 100%;
  max-width: 100vw;
  max-height: 100vh;
  padding: ${(props) => props.$padding || '2% 15%'};
  display: flex;
  flex-direction: ${(props) => props.$flexDirection || 'column'};
  align-items: flex-start;
  justify-content: center;
  gap: ${(props) => props.$gap || '24px 24px'};
  box-sizing: border-box;
`;

const Title = styled.h1`
  width: 100%;
  height: 100%;
  font-size: 24px;
  align-items: flex-start;
  justify-content: center;
  box-sizing: border-box;
`;

const SectionContainer = ({ flexDirection, title, children, padding, gap, alignItem}) => { 
  return (
    <StyledContainer $flexDirection={flexDirection} $padding={padding} $gap={gap} $alignItem={alignItem}>
      {title && <Title>{title}</Title>}
      {children}
    </StyledContainer>
  );
}; 

export default SectionContainer;
