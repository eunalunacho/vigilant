import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import NavigationButton from '../components/common/NavigationButton';
import TwoColumnItem from '../components/common/TwoColumnItem';
import Section from '../components/common/Section';

import TopBar from '../components/layout/TopBar';
import BaseContainer from '../components/layout/BaseContainer';
import SectionContainer from '../components/layout/SectionContainer';
import ColumnContainer from '../components/layout/ColumnContainer';

const Settings = () => {

  const location = useLocation();
  const navigate = useNavigate();

  const project_name = location.pathname.split('/')[2]

  const handleClick = (setting, project_name) => {
    navigate(`/Settings/${setting}/${project_name}/`);
  };

  return (
    <BaseContainer>
      <TopBar>
        <NavigationButton label="Home" path="/ManagerProject/" />
        <NavigationButton label="Map" path={`/FieldMap/${project_name}/`} />
        <NavigationButton label="CCTV" path={`/CCTVMonitor/${project_name}/`} />
        <NavigationButton label="Workers" path={`/Workers/${project_name}/`} />
        <NavigationButton label="Settings" path={`/Settings/${project_name}/`} />
      </TopBar>
      <SectionContainer title="Settings" >
        <ColumnContainer>
          <TwoColumnItem>
            <Section name="Project Area Setting" description="Edit area of your project" onClick={() => handleClick("ProjectSetting", project_name)}/>
          </TwoColumnItem>
          <TwoColumnItem>
            <Section name="Section Area Setting" description="Edit area of section in your project" onClick={() => handleClick("SectionSetting", project_name)}/>
          </TwoColumnItem>
        </ColumnContainer>
        <ColumnContainer>
          <TwoColumnItem>
            <Section name="CCTV Setting" description="Add CCTV in your project" onClick={() => handleClick("CCTVSetting", project_name)}/>
          </TwoColumnItem>
          <TwoColumnItem>
            <Section name="Worker Setting" description="Add workers in your project" onClick={() => handleClick("WorkerSetting", project_name)}/>
          </TwoColumnItem>
        </ColumnContainer>
      </SectionContainer>
    </BaseContainer>
  );
};

export default Settings;
