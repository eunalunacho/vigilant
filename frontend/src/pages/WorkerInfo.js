import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { EditProfileContext } from '../context/EditProfileContext';

import TopBar from '../components/layout/TopBar';
import BaseContainer from '../components/layout/BaseContainer';
import UserInfo from '../components/layout/UserInfo';
import FormContainer from '../components/layout/FormContainer';
import DropdownContainer from '../components/layout/DropdownContainer';
import ChipContainer from '../components/layout/ChipContainer';

import Form from '../components/common/Form';
import Input from '../components/common/Input';
import Error from '../components/common/Error';
import Dropdown from '../components/common/Dropdown';
import Chip from '../components/common/Chip';
import NavigationButton from '../components/common/NavigationButton';
import Button from '../components/common/Button';
import SectionContainer from '../components/layout/SectionContainer';

const years = Array.from({ length: 100 }, (_, i) => new Date().getFullYear() - i); 
const months = Array.from({ length: 12 }, (_, i) => i + 1); 
const days = Array.from({ length: 31 }, (_, i) => i + 1);

const WorkerInfo = () => {
  const { user } = useContext(AuthContext);
  const { formData, errors, handleChange, handleDateChange, handlePasswordChange, handleconfirm_passwordChange, handleRoleClick, handleSubmit, } = useContext(EditProfileContext);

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
      <UserInfo/>
      <SectionContainer flexDirection='column'>
        <TwoColumnContainer>
          <TwoColumnItem>
              <Section name="Number of Steps" description={device.steps} />
          </TwoColumnItem>
          <TwoColumnItem>
              <Section name="Heart Rate" description={device.heartRate} />
          </TwoColumnItem>
        </TwoColumnContainer>
      </SectionContainer>
      <SectionContainer>
        
      </SectionContainer>
    </BaseContainer>
  );
};

export default WorkerInfo;