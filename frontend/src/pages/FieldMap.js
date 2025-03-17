import React from 'react';

import TopBar from '../components/layout/TopBar';
import BaseContainer from '../components/layout/BaseContainer';
import NavigationButton from '../components/common/NavigationButton';
import SectionContainer from '../components/layout/SectionContainer';
import SideBarContainer from '../components/layout/SideBarContainer'; // Fixed import spelling
import FieldMapContainer from '../components/layout/FieldMapContainer';

const FieldMap = () => {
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
        </SideBarContainer>
        <FieldMapContainer />
      </SectionContainer>
    </BaseContainer>
  );
};

export default FieldMap;
