import React, { useContext } from 'react';
import styled from 'styled-components';
import { ProjectContext } from '../context/ProjectContext';

import TopBar from '../components/layout/TopBar';
import BaseContainer from '../components/layout/BaseContainer';
import FormContainer from '../components/layout/FormContainer';
import ButtonContainer from '../components/layout/ButtonContainer';
import MapPolyComponent from '../components/common/MapPolyComponent';

import Button from '../components/common/Button';
import Error from '../components/common/Error';
import Input from '../components/common/Input';
import Form from '../components/common/Form';
import NavigationButton from '../components/common/NavigationButton';

const Title = styled.h1`
  width: 100%;
  height: 100%;
  font-size: 32px;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
`;

const CreateSection = () => {
  const { sectionData, sectionErrors, handleSectionChange, handleSubmitSection } = useContext(ProjectContext);

  return (
    <BaseContainer>
      <TopBar>
        <NavigationButton label="Home" path="/Home"></NavigationButton>
      </TopBar>
      <FormContainer flexDirection="row">
        <MapPolyComponent />
        <Form onSubmit={handleSubmitSection}>
          <Title>Create Section</Title>
          <Input 
            label="Section Name" 
            id="sectionName" 
            type="text" 
            value={sectionData.sectionName} 
            onChange={handleSectionChange} 
            required 
            placeholder="Enter section name"
          />
          <Error visible={sectionErrors.sectionName}>Section Name is required.</Error>

          <Input 
            label="Section Description" 
            id="sectionDescription" 
            type="text" 
            value={sectionData.sectionDescription} 
            onChange={handleSectionChange} 
            required 
            placeholder="Enter section description"
          />
          <Error visible={sectionErrors.sectionDescription}>Section Description is required.</Error>

          <ButtonContainer>
            <Button label="Save" primary type="submit"></Button>
          </ButtonContainer>
        </Form>
      </FormContainer>
    </BaseContainer>
  );
};

export default CreateSection;
