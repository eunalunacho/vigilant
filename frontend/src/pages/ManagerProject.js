import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProjectContext } from '../context/ProjectContext';

import TopBar from '../components/layout/TopBar';
import BaseContainer from '../components/layout/BaseContainer';
import UserInfo from '../components/layout/UserInfo';
import SectionContainer from '../components/layout/SectionContainer';
import ButtonContainer from '../components/layout/ButtonContainer';
import TwoColumnContainer from '../components/layout/TwoColumnContainer';
import ThreeColumnContainer from '../components/layout/ThreeColumnContainer';

import NavigationButton from '../components/common/NavigationButton';
import Section from '../components/common/Section';
import Button from '../components/common/Button';
import TwoColumnItem from '../components/common/TwoColumnItem';
import ThreeColumnItem from '../components/common/ThreeColumnItem';

const ManagerProject = () => {
  const { projects, totalProjects, completedProjects, ongoingProjects } = useContext(ProjectContext); 
  const [showAll, setShowAll] = useState(false); 
  const navigate = useNavigate();
  
  const navigateTo = (path) => {
    navigate(path);
  };

  const displayedProjects = showAll ? projects : projects.slice(0, 4);

  return (
    <BaseContainer>
      <TopBar>
        <NavigationButton label="Project" path="/ManagerProject"></NavigationButton>
        <NavigationButton label="Device" path="/UserDevice"></NavigationButton>
      </TopBar> 
      <UserInfo/>
      <SectionContainer flexDirection='column' title="Projects">
        <TwoColumnContainer>
          {displayedProjects.map((project, index) => (
            <TwoColumnItem key={index}>
              <Section name={project.name} description={project.description} />
            </TwoColumnItem>
          ))}
        </TwoColumnContainer>
        <ButtonContainer>
          <Button label='Create Project' width='160px' onClick={() => navigateTo('/CreateProjects')}>Create Project</Button>
          {projects.length > 4 && ( 
            <Button primary width='160px' label={showAll ? 'See Less' : 'See All'} onClick={() => setShowAll(!showAll)}> </Button> 
          )}
        </ButtonContainer>
      </SectionContainer>
      <SectionContainer flexDirection='column' title="Overview">
        <ThreeColumnContainer>
          <ThreeColumnItem>
            <Section name="Total Projects" description={totalProjects} />
          </ThreeColumnItem>
          <ThreeColumnItem>
            <Section name="Completed Projects" description={completedProjects} />
          </ThreeColumnItem>
          <ThreeColumnItem>
            <Section name="Ongoing Projects" description={ongoingProjects} />
          </ThreeColumnItem>
        </ThreeColumnContainer>
      </SectionContainer>
    </BaseContainer>
  );
};

export default ManagerProject;