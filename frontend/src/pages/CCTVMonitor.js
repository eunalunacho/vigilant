import React, { useContext, useState } from 'react';
import { useLocation } from 'react-router-dom';

import { CCTVContext } from '../context/CCTVContext'

import TopBar from '../components/layout/TopBar';
import BaseContainer from '../components/layout/BaseContainer';
import NavigationButton from '../components/common/NavigationButton';
import SectionContainer from '../components/layout/SectionContainer';
import SideBarContainer from '../components/layout/SideBarContainer'; 
import TwoColumnContainer from '../components/layout/TwoColumnContainer';
import CCTVStreamComponent from '../components/common/CCTVStreamComponent';
import ModalPositioner from '../components/layout/ModalPositioner';
import EmergencyModal from '../components/layout/EmergencyModal';


const CCTVMonitor = () => {
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false); 
  const location = useLocation();

  const { cctvs } = useContext(CCTVContext)

  const project_name = location.pathname.split('/')[2]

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
      <SectionContainer flexDirection="row" padding="0% 0%" gap="0px 0px">
        <SideBarContainer />
        <SectionContainer flexDirection='column' title="CCTV" padding="2% 2%">
          <TwoColumnContainer>
            {Array.isArray(cctvs) && cctvs.map((cctv, index) => (
              <CCTVStreamComponent key={index} cctv_url={cctv.cctv_url} cctv_name={cctv.cctv_name}></CCTVStreamComponent>
            ))}
          </TwoColumnContainer>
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
      </SectionContainer>
    </BaseContainer>
  );
};

export default CCTVMonitor;
