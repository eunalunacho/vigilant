import React, { useContext } from 'react';
import styled from 'styled-components';
import { ProjectContext } from '../context/ProjectContext.js';
import { useLocation, useNavigate } from 'react-router-dom';

import TopBar from '../components/layout/TopBar.js';
import BaseContainer from '../components/layout/BaseContainer.js';
import FormContainer from '../components/layout/FormContainer.js';
import ButtonContainer from '../components/layout/ButtonContainer.js';
import MapPolyComponent from '../components/common/MapPolyComponent.js';
import FourColumnItem from '../components/common/FourColumnItem.js';
import Section from '../components/common/Section.js';

import Button from '../components/common/Button.js';
import Error from '../components/common/Error.js';
import Input from '../components/common/Input.js';
import Form from '../components/common/Form.js';
import NavigationButton from '../components/common/NavigationButton.js';
import SectionContainer from '../components/layout/SectionContainer.js';
import ColumnContainer from '../components/layout/ColumnContainer.js';

const Title = styled.h1`
  width: 100%;
  height: 100%;
  font-size: 32px;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
`;

const SectionSetting = () => {
  const location = useLocation();
  const { sectionData, sectionErrors, handlePolygonChange, handleSectionChange, handleSubmitSection } = useContext(ProjectContext);

  const project_name = location.pathname.split('/')[3]

  const navigate = useNavigate();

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
      <SectionContainer>
        <ColumnContainer>
          <FourColumnItem>
            <Section name="Project Area Setting" description="Edit area of your project" onClick={() => handleClick("ProjectSetting", project_name)}/>
          </FourColumnItem>
          <FourColumnItem>
            <Section name="Section Area Setting" description="Edit area of section in your project" onClick={() => handleClick("SectionSetting", project_name)}/>
          </FourColumnItem>
          <FourColumnItem>
            <Section name="CCTV Setting" description="Add CCTV in your project" onClick={() => handleClick("CCTVSetting", project_name)}/>
          </FourColumnItem>
          <FourColumnItem>
            <Section name="Worker Setting" description="Add workers in your project" onClick={() => handleClick("WorkerSetting", project_name)}/>
          </FourColumnItem>
        </ColumnContainer>
      </SectionContainer>
      <FormContainer flexDirection="row" lowPadding>
      <MapPolyComponent id="polygon_path" value={sectionData.polygon_path} onChange={handlePolygonChange}></MapPolyComponent>
      <Error visible={sectionErrors.polygon_path}>Project Polygon Path is required.</Error>
        <Form onSubmit={handleSubmitSection}>
          <Title>Section Setting</Title>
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

export default SectionSetting;
