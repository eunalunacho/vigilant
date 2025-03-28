import React, { useContext } from 'react';
import styled from 'styled-components';
import { ProjectContext } from '../context/ProjectContext';

import TopBar from '../components/layout/TopBar';
import BaseContainer from '../components/layout/BaseContainer';
import FormContainer from '../components/layout/FormContainer';
import ChipContainer from '../components/layout/ChipContainer';
import ButtonContainer from '../components/layout/ButtonContainer';
import DropdownContainer from '../components/layout/DropdownContainer';

import Button from '../components/common/Button'
import Chip from '../components/common/Chip'
import Error from '../components/common/Error'
import Input from '../components/common/Input'
import Form from '../components/common/Form'
import NavigationButton from '../components/common/NavigationButton';
import MapPolyComponent from '../components/common/MapPolyComponent';
import Dropdown from '../components/common/Dropdown';

const years = Array.from({ length: 100 }, (_, i) => new Date().getFullYear() - i); 
const months = Array.from({ length: 12 }, (_, i) => i + 1); 
const days = Array.from({ length: 31 }, (_, i) => i + 1);

const Title = styled.h1`
  width: 100%;
  height: 100%;
  font-size: 32px;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
`;

const CreateProject = () => {

  const { projectData, projectErrors, handlePolygonChange, handleChange, handleBudgetClick, handleSubmitProject, handleStartDateChange, handleEndDateChange } = useContext(ProjectContext);

  return (
    <BaseContainer>
      <TopBar>
        <NavigationButton label="Home" path="/ManagerProject/"></NavigationButton>
      </TopBar>
      <FormContainer flexDirection="row">
        <MapPolyComponent id="polygon_path" value={projectData.polygon_path} onChange={handlePolygonChange}></MapPolyComponent>
        <Error visible={projectErrors.polygon_path}>Project Polygon Path is required.</Error>
        <Form onSubmit={handleSubmitProject}>
          <Title>Create Project</Title>
          <Input label="Proejct Name" id="project_name" type="text" value={projectData.project_name} onChange={handleChange} required placeholder="Enter project name"></Input>
          <Error visible={projectErrors.project_name}>Proejct Name is required.</Error>

          <Input label="Proejct Description" id="project_description" type="text" value={projectData.project_description} onChange={handleChange} required placeholder="Enter project description"></Input>
          <Error visible={projectErrors.project_description}>Proejct Description is required.</Error>

          <DropdownContainer label="Project Start Date">
            <Dropdown label="year" id="start_year" options={years} value={projectData.start_year} onChange={handleStartDateChange} required placeholder="Year"></Dropdown>
            <Dropdown label="month" id="start_month" options={months} value={projectData.start_month} onChange={handleStartDateChange} required placeholder="Month"></Dropdown>
            <Dropdown label="day" id="start_day" options={days} value={projectData.start_day} onChange={handleStartDateChange} required placeholder="Day"></Dropdown>
          </DropdownContainer>

          <DropdownContainer label="Project End Date">
            <Dropdown label="year" id="end_year" options={years} value={projectData.end_year} onChange={handleEndDateChange} required placeholder="Year"></Dropdown>
            <Dropdown label="month" id="end_month" options={months} value={projectData.end_month} onChange={handleEndDateChange} required placeholder="Month"></Dropdown>
            <Dropdown label="day" id="end_day" options={days} value={projectData.end_day} onChange={handleEndDateChange} required placeholder="Day"></Dropdown>
          </DropdownContainer>

          <ChipContainer label="Budget Range">
            <Chip label="Less than $10,000" selected={projectData.budget === "less_10000"} onClick={() => handleBudgetClick('less_10000')}></Chip>
            <Chip label="$10,000 - $50,000" selected={projectData.budget === "10000_50000"} onClick={() => handleBudgetClick('10000_50000')}></Chip>
            <Chip label="Over $50,000" selected={projectData.budget === "over_50000"} onClick={() => handleBudgetClick('over_50000')}></Chip>
          </ChipContainer>
          <Error visible={projectErrors.budget}> Please select a Budget Range. </Error>

          <ButtonContainer>
            <Button label="Save" primary type="submit"></Button>
          </ButtonContainer>
        </Form>
      </FormContainer>
    </BaseContainer>
  );
};

export default CreateProject;
