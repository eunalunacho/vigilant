import styled from 'styled-components';

const StyledContainer = styled.div`
  background: white;
  display: flex;
  width: 100%;
  padding-top: 60px;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  box-sizing: border-box;
`;

const BaseContainer = ({ children }) => { 
    return <StyledContainer>{children}</StyledContainer>; 
}; 

export default BaseContainer;
