import React, { useContext } from 'react';
import { UserInfoContext } from '../context/UserInfoContext';
import { EditProfileContext } from '../context/EditProfileContext';

import TopBar from '../components/layout/TopBar';
import BaseContainer from '../components/layout/BaseContainer';
import UserInfo from '../components/layout/UserInfo';
import FormContainer from '../components/layout/FormContainer';

import Form from '../components/common/Form';
import Input from '../components/common/Input';
import Error from '../components/common/Error';
import NavigationButton from '../components/common/NavigationButton';
import Button from '../components/common/Button';

const EditProfile = () => {
  const { user } = useContext(UserInfoContext);
  const { formData, errors, handleChange, handleDateChange, handlePasswordChange, handleconfirm_passwordChange, handleSubmit, } = useContext(EditProfileContext);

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
      <UserInfo edit='true'/>
      <FormContainer flexDirection="row" title="Edit Profile" lowPadding="true">
        <Form onSubmit={handleSubmit}>

          <Input label="Phone Number" id="phone_number" type="tel" value={formData.phone_number} onChange={handleChange} required placeholder={user.phone_number}></Input>
          <Error visible={errors.phone_number}>Phone number is required.</Error>

          <Input label="ID" id="username" type="text" value={formData.username} onChange={handleChange} required placeholder={user.username}></Input>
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