import React, { useContext, useState } from 'react';
import { useLocation } from 'react-router-dom';

import { ProjectContext } from '../context/ProjectContext';

import TopBar from '../components/layout/TopBar';
import BaseContainer from '../components/layout/BaseContainer';
import TwoColumnContainer from '../components/layout/TwoColumnContainer';
import SectionContainer from '../components/layout/SectionContainer';
import GraphContainer from '../components/layout/GraphContainer';
import ButtonContainer from '../components/layout/ButtonContainer';

import TwoColumnItem from '../components/common/TwoColumnItem';
import NavigationButton from '../components/common/NavigationButton';
import Section from '../components/common/Section';
import LineGraph from '../components/common/LineGraph';
import BarGraph from '../components/common/BarGraph';
import Button from '../components/common/Button';
import WorkerComponent from '../components/common/WorkerComponent';
import ModalPositioner from '../components/layout/ModalPositioner';
import EmergencyModal from '../components/layout/EmergencyModal';


const Workers = () => {
  const location = useLocation();

  const { workers, activityTrend, accidentTrend, accidentCount} = useContext(ProjectContext)
  
  const [showAll, setShowAll] = useState(false); 
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false); 

  const project_name = location.pathname.split('/')[2]
  const Workers = Array.isArray(workers) ? workers : [];
  const displayedWorkers = showAll ? Workers : Workers.slice(0, 2);

  return (
    <BaseContainer>
      <TopBar>
        <NavigationButton label="Home" path="/ManagerProject/" />
        <NavigationButton label="Map" path={`/FieldMap/${project_name}/`} />
        <NavigationButton label="CCTV" path={`/CCTVMonitor/${project_name}/`} />
        <NavigationButton label="Workers" path={`/Workers/${project_name}/`} />
        <NavigationButton label="Create Section" path={`/CreateSection/${project_name}/`} />
        <NavigationButton label="Settings" path={`/Settings/${project_name}/`} />
      </TopBar>
      <SectionContainer flexDirection='column'>
        <TwoColumnContainer>
          <TwoColumnItem>
            <GraphContainer name="Worker's Active Trend" description="Show all workers total activity based on steps data">
              <LineGraph data={activityTrend} xdataKey="date" ydataKey="steps" fontSize={12}/>
            </GraphContainer>
          </TwoColumnItem>
          <TwoColumnItem>
            <GraphContainer name="Safety Accident Trend" description="Show total safety accident trend">
              <BarGraph data={accidentTrend} xdataKey="date" ydataKey="accidents" fontSize={12}/>
            </GraphContainer>
          </TwoColumnItem>
        </TwoColumnContainer>
        <TwoColumnContainer>
          <TwoColumnItem>
            <Section name="Fire Detection Count" description={accidentCount.fire_count} />
          </TwoColumnItem>
          <TwoColumnItem>
            <Section name="Fall Count" description={accidentCount.fall_count} />
          </TwoColumnItem>
        </TwoColumnContainer>
      </SectionContainer >
      <SectionContainer flexDirection='column' title="Workers">
        {Array.isArray(displayedWorkers) && displayedWorkers.map((worker, index) => (
          <WorkerComponent key={index} worker={worker}/>
        ))}
        <ButtonContainer>
          {workers.length > 4 && ( 
            <Button primary width='160px' label={showAll ? 'See Less' : 'See All'} onClick={() => setShowAll(!showAll)}> </Button> 
          )}
        </ButtonContainer>
        <ModalPositioner>
            <button 
              onClick={() => setIsEmergencyOpen(true)}
              style={{
                position: 'absolute',
                bottom: '100%',
                right: 0,
                marginBottom: '10px',
                padding: '8px 16px',
                background: '#f44336',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              테스트 알림
            </button>
            <EmergencyModal isOpen={isEmergencyOpen} closeModal={() => setIsEmergencyOpen(false)}/>
          </ModalPositioner>
      </SectionContainer>
    </BaseContainer>
  );
};

export default Workers;
