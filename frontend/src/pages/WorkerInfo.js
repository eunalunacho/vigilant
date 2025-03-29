import React, { useContext } from 'react';
import { UserInfoContext } from '../context/UserInfoContext';

import TopBar from '../components/layout/TopBar';
import BaseContainer from '../components/layout/BaseContainer';
import UserInfo from '../components/layout/UserInfo';
import TwoColumnContainer from '../components/layout/TwoColumnContainer';
import SectionContainer from '../components/layout/SectionContainer';
import GraphContainer from '../components/layout/GraphContainer';

import TwoColumnItem from '../components/common/TwoColumnItem';
import NavigationButton from '../components/common/NavigationButton';
import Section from '../components/common/Section';
import LineGraph from '../components/common/LineGraph';

const WorkerInfo = () => {
  const { user, stepsData, heartRateData, stepsSequenceData } = useContext(UserInfoContext);

  return (
    <BaseContainer>
      <TopBar>
        {user.role === "manager" ? (
          <>
            <NavigationButton label="Project" path="/ManagerProject/" />
            <NavigationButton label="Device" path="/UserDevice/" />
            <NavigationButton label="Work Info" path="/WorkerInfo/" />
          </>
        ) : (
          <>
            <NavigationButton label="Device" path="/UserDevice/" />
            <NavigationButton label="Work Info" path="/WorkerInfo/" />
          </>
        )}
      </TopBar> 
      <UserInfo/>
      <SectionContainer flexDirection='column'>
        <TwoColumnContainer>
          <TwoColumnItem>
            <Section name="Number of Steps" description={stepsData.steps} />
          </TwoColumnItem>
          <TwoColumnItem>
            <Section name="Heart Rate" description={heartRateData.heart_rate} />
          </TwoColumnItem>
        </TwoColumnContainer>
        <GraphContainer name="Active Trend" description="Show your activity based on steps data from the device">
          <LineGraph data={stepsSequenceData} xdataKey="date" ydataKey="steps" />
        </GraphContainer>
      </SectionContainer>
    </BaseContainer>
  );
};

export default WorkerInfo;
