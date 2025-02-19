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

const years = Array.from({ length: 100 }, (_, i) => new Date().getFullYear() - i); 
const months = Array.from({ length: 12 }, (_, i) => i + 1); 
const days = Array.from({ length: 31 }, (_, i) => i + 1);

const EditProfile = () => {
  const { user } = useContext(AuthContext);
  const { formData, errors, handleChange, handleDateChange, handlePasswordChange, handleconfirm_passwordChange, handleSubmit, } = useContext(EditProfileContext);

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
      <FormContainer flexDirection="row" title="Edit Profile" lowPadding="true">
        <Form onSubmit={handleSubmit}>

          <Input label="Name" id="full_name" type="name" value={formData.full_name} onChange={handleChange} required placeholder="Enter your name"></Input>
          <Error visible={errors.full_name}>Name is required.</Error>

          <DropdownContainer label="Date of Birth">
            <Dropdown label="year" id="birth_year" options={years} value={formData.birth_year} onChange={handleDateChange} required placeholder="Year"></Dropdown>
            <Dropdown label="month" id="birth_month" options={months} value={formData.birth_month} onChange={handleDateChange} required placeholder="Month"></Dropdown>
            <Dropdown label="day" id="birth_day" options={days} value={formData.birth_day} onChange={handleDateChange} required placeholder="Day"></Dropdown>
          </DropdownContainer>

          <Input label="Phone Number" id="phone_number" type="tel" value={formData.phone_number} onChange={handleChange} required placeholder="Enter your phone number"></Input>
          <Error visible={errors.phone_number}>Phone number is required.</Error>

          <Input label="ID" id="username" type="text" value={formData.username} onChange={handleChange} required placeholder="Enter your ID"></Input>
          <Error visible={errors.username}>ID is required.</Error>

          <Input label="Password" type="password" id="password" value={formData.password} onChange={handlePasswordChange} required placeholder="Enter password"></Input>
          <Error visible={errors.password}> Password must be at least 8 characters long and include a mix of uppercase letters, lowercase letters, numbers, and special characters. </Error>

          <Input label="Confirm Password" id="confirm_password" type="password" value={formData.confirm_password} onChange={handleconfirm_passwordChange} required placeholder="Enter password again"></Input>
          <Error visible={errors.confirm_password}> Password do not match. </Error>

          <Button label="Edit Profile" primary type="submit"></Button>

        </Form>
      </FormContainer>
    </BaseContainer>
  );
};

export default EditProfile;