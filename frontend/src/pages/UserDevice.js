import React, { useContext, useState } from 'react';
import { UserInfoContext } from '../context/UserInfoContext';
import { DeviceContext } from '../context/DeviceContext';

import TopBar from '../components/layout/TopBar';
import BaseContainer from '../components/layout/BaseContainer';
import UserInfo from '../components/layout/UserInfo';
import SectionContainer from '../components/layout/SectionContainer';
import ButtonContainer from '../components/layout/ButtonContainer';
import TwoColumnContainer from '../components/layout/TwoColumnContainer';
import TwoColumnItem from '../components/common/TwoColumnItem';
import NavigationButton from '../components/common/NavigationButton';
import Section from '../components/common/Section';
import Button from '../components/common/Button';

const UserDevice = () => {
  const { user, userDevice } = useContext(UserInfoContext);
  const { devices } = useContext(DeviceContext);
  const [showAll, setShowAll] = useState(false);

  const displayedDevices = showAll ? devices : devices.slice(0, 4);

  return (
    <BaseContainer>
      <TopBar>
        {user.role === "manager" ? (
          <>
            <NavigationButton label="Project" path="/ManagerProject" />
            <NavigationButton label="Device" path="/UserDevice" />
            <NavigationButton label="Work Report" path="/WorkerReport" />
          </>
        ) : (
          <>
            <NavigationButton label="Device" path="/UserDevice" />
            <NavigationButton label="Work Report" path="/WorkerReport" />
          </>
        )}
      </TopBar>
      <UserInfo />
      {userDevice && (
        <SectionContainer flexDirection='column' title="My Device">
          <Section name={userDevice.device_name} description={`Battery: ${userDevice.battery}`} buttonLabel='Disconnection' buttonWidth='160px'/>
        </SectionContainer>
      )}
      <SectionContainer flexDirection='column' title="Connectable Devices">
        <TwoColumnContainer>
          {displayedDevices.map((devices, index) => (
            <TwoColumnItem key={index}>
              <Section name={devices.device_name} description={`Battery: ${devices.battery}`} buttonLabel='Connection' primary buttonWidth='160px'/>
            </TwoColumnItem>
          ))}
        </TwoColumnContainer>
        <ButtonContainer>
          {devices.length > 4 && (
            <Button primary width="160px" label={showAll ? 'See Less' : 'See All'} onClick={() => setShowAll(!showAll)}> </Button>
          )}
        </ButtonContainer>
      </SectionContainer>
    </BaseContainer>
  );
};

export default UserDevice;
