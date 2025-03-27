import React from 'react';
import styled from 'styled-components';

import defaultAvatar from '../../assets/image/default-avatar.jpg';

// Styled Components
const ItemContainer = styled.div`
  width: 320px;
  height: 140px;
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const FrameContainer = styled.div`
  align-self: stretch;
  height: 40px;
  padding: 0 10px;
  overflow: hidden;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
`;

const Avatar = styled.div`
  width: 40px;
  height: 40px;
  background: rgba(216.75, 216.75, 216.75, 0.50);
  border-radius: 50%;
  background-image: ${({ $image_url }) => `url(${$image_url})`};
  background-size: 40px 40px;
  background-position: center;
  overflow: hidden;
`;

const DetailsContainer = styled.div`
  height: 40px;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 5px;
`;

const Name = styled.div`
  width: 119px;
  display: flex;
  justify-content: flex-end;
  flex-direction: column;
  color: black;
  font-size: 20px;
  font-family: 'NanumSquare';
  font-weight: 400;
`;

const Location = styled.div`
  display: flex;
  justify-content: flex-end;
  flex-direction: column;
  font-size: 16px;
  font-family: 'NanumSquare';
  font-weight: 700;
  color: ${(props) => (props.secondary ? '#717171' : 'black')};
`;

const Row = styled.div`
  align-self: stretch;
  flex: 1 1 0;
  padding: 10px 0;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
`;

const Metric = styled.div`
  flex: 1 1 0;
  align-self: stretch;
  padding: 5px 10px;
  overflow: hidden;
  border-radius: 6px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  display: inline-flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
`;

const MetricTitle = styled.div`
  align-self: stretch;
  flex: 1 1 0;
  display: flex;
  justify-content: center;
  flex-direction: column;
  color: rgba(0, 0, 0, 0.5);
  font-size: 14px;
  font-family: 'NanumSquare';
  font-weight: 400;
`;

const MetricData = styled.div`
  align-self: stretch;
  flex: 1 1 0;
  display: flex;
  justify-content: center;
  flex-direction: column;
  color: black;
  font-size: 14px;
  font-family: 'NanumSquare';
  font-weight: 700;
`;


// React Component
const WorkerItem = ({ full_name, section, heart_rate, steps, image_url }) => {
  
  const image = image_url || defaultAvatar; /* 임시데이터 */

  return (
    <ItemContainer>
      <FrameContainer>
        <Avatar $image_url={image} />
        <DetailsContainer>
          <Name>{full_name}</Name>
          <Location>Location</Location>
          <Location secondary>{section}</Location>
        </DetailsContainer>
      </FrameContainer>
      <Row>
        <Metric>
          <MetricTitle>Number of Steps</MetricTitle>
          <MetricData>{steps}</MetricData>
        </Metric>
        <Metric>
          <MetricTitle>Heart Rate</MetricTitle>
          <MetricData>{heart_rate}</MetricData>
        </Metric>
      </Row>
    </ItemContainer>
  );
};

export default WorkerItem;
