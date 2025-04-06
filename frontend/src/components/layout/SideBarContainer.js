import styled from 'styled-components';
import { useContext } from 'react';

import WorkerItem from '../common/WorkerItem';

import { ProjectContext } from '../../context/ProjectContext';

const StyledContainer = styled.div`
  width: 320px;
  height: 100vh;
  flex-shrink: 0;
  padding: 20px 20px 20px 20px;
  background-color:rgba(0, 0, 0, 0.05);
  display: flex; 
  flex-direction: column; 
  gap: 10px;
  overflow-y: auto; /* Adds scrollbar when content overflows vertically */
`;

const SideBarContainer = () => { 

  const { workers } = useContext(ProjectContext);
  
  return (
    <StyledContainer>
      {workers.map((worker, index) => (
        <WorkerItem key={index} full_name={worker.full_name} section={worker.section} steps={worker.current_steps} heart_rate={worker.heart_rate} image_url={worker.image_url} />
      ))}
    </StyledContainer>
  ); 
}; 

export default SideBarContainer;
