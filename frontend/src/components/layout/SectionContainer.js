import styled from 'styled-components';

const StyledContainer = styled.div`
  width: 100%;
  max-width: 100vw;
  max-height: 100vh;
  padding: 60px 170px;
  display: flex;
  flex-direction: ${(props) => props.flexDirection || 'column'};
  align-items: center;
  justify-content: center;
  gap: 24px 24px;
  box-sizing: border-box;
`;

const Title = styled.h1`
  width: 100%;
  height: 100%;
  font-size: 32px;
  align-items: flex-start;
  justify-content: center;
  box-sizing: border-box;
`;

const SectionContainer = ({ flexDirection, title, children }) => { 
    return (
        <StyledContainer flexDirection={flexDirection}>
            {title && <Title>{title}</Title>}
            {children}
        </StyledContainer>
    );
}; 

export default SectionContainer;
