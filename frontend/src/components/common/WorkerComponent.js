import React from 'react';
import styled from 'styled-components';

import LineGraph from './LineGraph';

import defaultAvatar from '../../assets/image/default-avatar.jpg';

// Styled Components
const Container = styled.div`
  width: 100%;
  height: 100px;
  padding: 20px;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
`;

const Frame = styled.div`
  flex: 1 1 0;
  align-self: stretch;
  padding: 10px;
  overflow: hidden;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 20px;
`;

const Avatar = styled.div`
  width: 80px;
  height: 80px;
  background: rgba(216.75, 216.75, 216.75, 0.50);
  border-radius: 50%;
  background-image: ${({ $image_url }) => `url(${$image_url})`};
  background-size: 80px 80px;
  background-position: center;
  overflow: hidden;
`;

const TextContainer = styled.div`
  width: 100px;
  align-self: stretch;
  padding: 5px 10px;
  overflow: hidden;
  border-radius: 6px;
  outline-offset: -1px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
`;

const Name = styled.div`
  color: black;
  font-size: 20px;
  font-family: 'NanumSquare';
  font-weight: 700;
  line-height: 32px;
`;

const Section = styled.div`
  align-items: center;
  font-size: 16px;
  font-family: 'NanumSquare';
  font-weight: 400;
  color: rgba(0, 0, 0, 0.60);
`;

const MetricContainer = styled.div`
  width: 100px;
  align-self: stretch;
  padding: 5px 10px;
  overflow: hidden;
  border-radius: 6px;
  outline: 1px rgba(0, 0, 0, 0.10) solid;
  outline-offset: -1px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
`;

const Title = styled.div`
  color: rgba(0, 0, 0, 0.50);
  font-size: 14px;
  font-family: 'NanumSquare';
  font-weight: 400;
  line-height: 20px;
`;

const Data = styled.div`
  font-size: 16px;
  font-family: 'Roboto';
  font-weight: 500;
  color: black;
`;

const GraphContainer = styled.div`
  align-self: stretch;
  position: relative;
`;


// Main Component
const WorkerComponent = ({ worker }) => {

  const image = worker.image_url || defaultAvatar; /* 임시데이터 */

  return (
    <Container>
      <Frame>
        <Avatar $image_url={image} />
        <TextContainer>
          <Name>{worker.full_name}</Name>
          <Section>{worker.section}</Section>
        </TextContainer>
      </Frame>

      <MetricContainer>
        <Title>Steps</Title>
        <Data>{worker.current_steps}</Data>
      </MetricContainer>

      <MetricContainer>
        <Title>Heart Rate</Title>
        <Data>{worker.heart_rate}</Data>
      </MetricContainer>

      <MetricContainer style={{ flex: '1 1 0' }}>
        <GraphContainer padding='0px'>
          <LineGraph data={worker.steps_sequence} xdataKey='date' ydataKey='steps' height={100} fontSize={9} showLegend={false}/>
        </GraphContainer>
      </MetricContainer>
    </Container>
  );
};

export default WorkerComponent;