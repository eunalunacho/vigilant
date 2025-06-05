import React, { useEffect, useContext } from 'react';
import styled from 'styled-components';

import { CCTVContext } from '../context/CCTVContext';

import ColumnContainer from '../components/layout/ColumnContainer';
import SectionContainer from '../components/layout/SectionContainer';
import CCTVStreamComponent from '../components/common/CCTVStreamComponent';

const Container = styled.div`
  background: white;
  display: flex;
  width: 100%;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
`;

function getSecureCctvUrl(url) {
  if (!url) return '';
  // http/https 모두 변환: http(s)://192.168.45.55/mjpeg/1 → /cctv-stream/1
  return url.replace(/^https?:\/\/192\.168\.45\.55\/mjpeg\//, '/cctv-stream/');
}

const About = () => {
  const { cctvs, fetchCCTVData } = useContext(CCTVContext);

  useEffect(() => {
    fetchCCTVData();
  }, []);

  return (
    <Container>
      <SectionContainer flexDirection="column" title="CCTV Streams" padding="2% 2%">
        <ColumnContainer>
          {Array.isArray(cctvs) && cctvs.map((cctv, index) => (
            <CCTVStreamComponent
              key={index}
              cctv_url={getSecureCctvUrl(cctv.cctv_url)}
              cctv_name={cctv.cctv_name}
            />
          ))}
        </ColumnContainer>
      </SectionContainer>
    </Container>
  );
};

export default About;