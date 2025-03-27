import styled from 'styled-components';

const StyledContainer = styled.div`
  width: 360px;
  height: 100vh;
  padding: 5%, 5%;
  background-color:rgba(0, 0, 0, 0.05);
  display: flex; 
  flex-direction: column; 
  overflow-y: auto; /* Adds scrollbar when content overflows vertically */
`;

const SideBarContainer = ({ children }) => { 
    return (
      <StyledContainer>{children}</StyledContainer>
    ); 
}; 

export default SideBarContainer;
