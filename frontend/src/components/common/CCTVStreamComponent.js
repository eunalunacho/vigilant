import React from 'react';
import styled from 'styled-components';

const StyledContainer = styled.div`
  flex: 1 1 0;
  align-self: stretch;
  overflow: hidden;
  border-radius: 6px;
  outline: 1px rgba(0, 0, 0, 0.1) solid;
  outline-offset: -1px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
`;

const StyledImage = styled.img`
  width: 100%;
  height: auto;
`;

const TextContent = styled.div`
  flex: 1 1 0;
  align-self: stretch;
  padding: 12px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
`;

const TitleText = styled.div`
  width: 100%;
  color: black;
  font-size: 16px;
  font-family: 'NanumSquare';
  font-weight: 400;
  line-height: 24px;
`;

const CCTVStreamComponent = ({ cctv_name, cctv_url }) => {
  if (!cctv_url) {
    return (
      <StyledContainer>
        <TextContent>
          <TitleText>{cctv_name || 'No CCTV Name Provided'}</TitleText>
          <p style={{ color: 'red' }}>CCTV stream URL is not available.</p>
        </TextContent>
      </StyledContainer>
    );
  }

  return (
    <StyledContainer>
      {/* MJPEG 스트림을 이미지 태그에서 직접 표시 */}
      <StyledImage src={`${cctv_url}`} alt="CCTV Stream" />
      <TextContent>
        <TitleText>{cctv_name}</TitleText>
      </TextContent>
    </StyledContainer>
  );
};

export default CCTVStreamComponent;
