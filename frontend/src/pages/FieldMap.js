import React from 'react';
import { useLocation } from 'react-router-dom';

import TopBar from '../components/layout/TopBar';
import BaseContainer from '../components/layout/BaseContainer';
import NavigationButton from '../components/common/NavigationButton';
import SectionContainer from '../components/layout/SectionContainer';
import SideBarContainer from '../components/layout/SideBarContainer'; // Fixed import spelling
import FieldMapContainer from '../components/layout/FieldMapContainer';

const FieldMap = () => {

  const location = useLocation();

  const project_name = location.pathname.split('/')[2]

  return (
    <BaseContainer>
      <TopBar>
        <NavigationButton label="Home" path="/ManagerProject/" />
        <NavigationButton label="Map" path={`/FieldMap/${project_name}/`} />
        <NavigationButton label="CCTV" path={`/CCTVMonitor/${project_name}/`} />
        <NavigationButton label="Workers" path={`/Workers/${project_name}/`} />
        <NavigationButton label="Create Section" path={`/CreateSection/${project_name}/`} />
        <NavigationButton label="Settings" path={`/Settings/${project_name}/`} />
      </TopBar>
      <SectionContainer flexDirection="row" padding="0% 0%" gap="0px 0px">
        <SideBarContainer/>
        <SectionContainer padding="0% 0%" gap="0px 0px">
          <FieldMapContainer />
        </SectionContainer>
      </SectionContainer>
    </BaseContainer>
  );
};

export default FieldMap;
