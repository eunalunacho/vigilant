import { useRef } from "react";
import styled from "styled-components";

const Container = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 80px;
`;

const StyledFileInput = styled.div`
  display: flex;
  gap: 16px;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 16px;
  width: 400px;
`;

const AttachmentButton = styled.div`
  width: fit-content;
  padding: 16px;
  background-color: #191b27;
  border-radius: 12px;
  color: white;
  font-weight: bold;
  cursor: pointer;
`;

const Input = styled.input`
  display: none;
`;

const AttachedFile = styled.p`
  font-size: 16px;
  font-weight: bold;
  color: #999;
`;

const FileUploadButton = ({ onChange, id, fileName }) => {
  const inputEl = useRef(null);

  const triggerFileInput = () => {
    inputEl.current.click();
  };

  return (
    <Container>
      <StyledFileInput>
        <AttachmentButton onClick={triggerFileInput}>
          🔗 FILE UPLOAD
        </AttachmentButton>
        {fileName && <AttachedFile>{fileName}</AttachedFile>}
      </StyledFileInput>
      <Input
        type="file"
        accept="image/*"
        ref={inputEl}
        onChange={onChange}
        id={id}
      />
    </Container>
  );
};

export default FileUploadButton;
