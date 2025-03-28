import styled from 'styled-components';

const StyledContainer = styled.div`
  width: 320px;
  height: 100vh;
  flex-shrink: 0;
  padding: 60px 20px 20px 20px;
  background-color:rgba(0, 0, 0, 0.05);
  display: flex; 
  flex-direction: column; 
  gap: 10px;
  overflow-y: auto; /* Adds scrollbar when content overflows vertically */
`;

const SideBarContainer = ({ children }) => { 
    return (
      <StyledContainer>{children}</StyledContainer>
    ); 
}; 

export default SideBarContainer;
