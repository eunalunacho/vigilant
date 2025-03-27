import React from 'react';
import { ProjectContext } from '../context/ProjectContext';
import { useLocation } from 'react-router-dom';
import { useContext } from 'react';

import TopBar from '../components/layout/TopBar';
import BaseContainer from '../components/layout/BaseContainer';
import NavigationButton from '../components/common/NavigationButton';
import SectionContainer from '../components/layout/SectionContainer';
import SideBarContainer from '../components/layout/SideBarContainer'; // Fixed import spelling
import FieldMapContainer from '../components/layout/FieldMapContainer';
import WorkerItem from '../components/common/WorkerItem';

const FieldMap = () => {

  const location = useLocation();
  const { workers } = useContext(ProjectContext);

  const project_name = location.pathname.split('/')[2]

  return (
    <BaseContainer>
      <TopBar>
        <NavigationButton label="Home" path="/ManagerProject/" />
        <NavigationButton label="Map" path={`/FieldMap/${project_name}`} />
        <NavigationButton label="CCTV" path={`/CCTVMonitor/${project_name}`} />
        <NavigationButton label="Workers" path={`/Workers/${project_name}`} />
        <NavigationButton label="Create Section" path={`/CreateSection/${project_name}`} />
        <NavigationButton label="Setting" path={`/Settings/${project_name}`} />
      </TopBar>

      <SectionContainer flexDirection="row" padding="0% 0%" gap="0px 0px">
        <SideBarContainer>
          {workers.map((worker, index) => (
            <WorkerItem full_name={worker.full_name} section={worker.section} steps={worker.steps} heart_rate={worker.heart_rate} image_url={worker.image_url} />
          ))}
        </SideBarContainer>
        <FieldMapContainer />
      </SectionContainer>
    </BaseContainer>
  );
};

export default FieldMap;
