import styled from 'styled-components';

const StyledFormContainer = styled.div`
  width: 100%;
  height: 100%;
  max-width: 100vw;
  max-height: 100vh;
  padding: ${(props) => (props.$lowPadding ? '3% 10%' : '10% 10%' )}; // notPadding이 true이면 0, 그렇지 않으면 patting 10% 10%
  display: flex;
  flex-direction: ${(props) => props.$flexDirection || 'column'};
  align-items: center;
  justify-content: center;
  gap: 60px 60px;
  box-sizing: border-box;
`;

const Title = styled.h1`
  width: 40%;
  height: 100%;
  font-size: 32px;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
`;

const FormContainer = ({ flexDirection, title, lowPadding, children }) => { 
    return (
      <StyledFormContainer $flexDirection={flexDirection} $lowPadding={lowPadding}>
          {title && <Title>{title}</Title>}
          {children}
      </StyledFormContainer>
    );
}; 

export default FormContainer;
