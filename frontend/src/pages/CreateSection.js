import React, { useContext } from 'react';
import styled from 'styled-components';
import { ProjectContext } from '../context/ProjectContext';
import { useLocation } from 'react-router-dom';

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
  const location = useLocation();
  const { sectionData, sectionErrors, handlePolygonChange, handleSectionChange, handleSubmitSection } = useContext(ProjectContext);

  const project_name = location.pathname.split('/')[2]

  return (
    <BaseContainer>
      <TopBar>
        <NavigationButton label="Map" path={`/FieldMap/${project_name}/`}></NavigationButton>
      </TopBar>
      <FormContainer flexDirection="row">
      <MapPolyComponent id="polygon_path" value={sectionData.polygon_path} onChange={handlePolygonChange}></MapPolyComponent>
      <Error visible={sectionErrors.polygon_path}>Project Polygon Path is required.</Error>
        <Form onSubmit={handleSubmitSection}>
          <Title>Create Section</Title>
          <Input 
            label="Section Name" 
            id="section_name" 
            type="text" 
            value={sectionData.section_name} 
            onChange={handleSectionChange} 
            required 
            placeholder="Enter section name"
          />
          <Error visible={sectionErrors.section_name}>Section Name is required.</Error>

          <Input 
            label="Section Description" 
            id="section_description" 
            type="text" 
            value={sectionData.section_description} 
            onChange={handleSectionChange} 
            required 
            placeholder="Enter section description"
          />
          <Error visible={sectionErrors.section_description}>Section Description is required.</Error>

          <ButtonContainer>
            <Button label="Save" primary type="submit"></Button>
          </ButtonContainer>
        </Form>
      </FormContainer>
    </BaseContainer>
  );
};

export default CreateSection;
