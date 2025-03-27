import React from 'react';
import { ProjectContext } from '../context/ProjectContext';
import { useContext } from 'react';

import TopBar from '../components/layout/TopBar';
import BaseContainer from '../components/layout/BaseContainer';
import NavigationButton from '../components/common/NavigationButton';
import SectionContainer from '../components/layout/SectionContainer';
import SideBarContainer from '../components/layout/SideBarContainer'; // Fixed import spelling
import FieldMapContainer from '../components/layout/FieldMapContainer';
import WorkerItem from '../components/common/WorkerItem';

const FieldMap = () => {

  const { workers } = useContext(ProjectContext);

  return (
    <BaseContainer>
      <TopBar>
        <NavigationButton label="Home" path="/ManagerProject" />
        <NavigationButton label="Map" path="/FieldMap" />
        <NavigationButton label="CCTV" path="/CCTVMonitor" />
        <NavigationButton label="Workers" path="/Workers" />
        <NavigationButton label="Setting" path="/Setting" />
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
