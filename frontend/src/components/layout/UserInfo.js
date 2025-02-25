import React, { useContext, useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { UserInfoContext } from '../../context/UserInfoContext';
import defaultAvatar from '../../assets/image/default-avatar.jpg';

import ButtonContainer from './ButtonContainer';
import Button from '../common/Button';
import ImageUploadModal from './ImageUploadModal';

const StyledUserInfoContainer = styled.div`
  width: 100%;
  height: 200px;
  padding: 60px 170px;
  background: rgba(0, 0, 0, 0.60);
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 40px;
  box-sizing: border-box;
`;

const Avatar = styled.div`
  width: 100px;
  height: 100px;
  background: rgba(216.75, 216.75, 216.75, 0.50);
  border-radius: 50%;
  background-image: ${({ image_url }) => `url(${image_url})`};
  background-size: 100px 100px;
  background-position: center;
  overflow: hidden;
  cursor: ${({ edit }) => (edit ? 'pointer' : 'default')};
`;

const Container = styled.div`
  width: 50%;
  height: 60px;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 12px;
  display: inline-flex;
  flex-direction: column;
`;

const Title = styled.div`
  align-self: stretch;
  color: white;
  font-size: 24px;
  font-family: 'NanumSquare';
  font-weight: 700;
  line-height: 32px;
  word-wrap: break-word;
`;

const LabelNormal = styled.div`
  padding: 2px 4px;
  background: rgba(216.75, 216.75, 216.75, 0.50);
  border-radius: 2px;
  overflow: hidden;
  justify-content: flex-start;
  align-items: center;
  gap: 2px;
  display: inline-flex;
`;

const LabelText = styled.div`
  color: black;
  font-size: 12px;
  font-family: 'NanumSquare';
  font-weight: 400;
  line-height: 16px;
  word-wrap: break-word;
`;

const UserInfo = ({ edit }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { user, handleLogout } = useContext(UserInfoContext);

  const image_url = user.image_url || defaultAvatar; /* 임시데이터 */
  const navigate = useNavigate();

  const navigateTo = (path) => {
    navigate(path);
  };

  return (
    <StyledUserInfoContainer>
      <Avatar image_url={image_url} edit={edit} onClick={()=> setIsModalOpen(true)} />
      <Container>
        <Title>{user.full_name}</Title>
        <LabelNormal>
          <LabelText>{user.role}</LabelText>
        </LabelNormal>
      </Container>
      {!edit && (
        <ButtonContainer width='332px'>
          <Button label="Edit Profile" primary onClick={() => navigateTo('/EditProfile')} />
          <Button label="Log Out" primary onClick={handleLogout} />
        </ButtonContainer>
      )}
      <ImageUploadModal isOpen={isModalOpen} onRequestClose={() => setIsModalOpen(false)}/>
    </StyledUserInfoContainer>
  );
};

export default UserInfo;
