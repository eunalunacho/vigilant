import styled from 'styled-components';

const StyledButton = styled.button`
  width: ${(props) => props.$width || '100%'};
  padding: 12px 16px;
  border-radius: 8px;
  border: 1px solid black;
  background: ${(props) => (props.$primary ? 'black' : 'white')};
  color: ${(props) => (props.$primary ? 'white' : 'black')};
  font-size: 16px;
  line-height: normal;
  display: inline-block; /* display 속성을 inline-block으로 설정 */
`;

const Button = ({ label, primary, type, width, onClick }) => {
  return (
    <StyledButton $primary={primary} type={type} $width={width} onClick={onClick}>
      {label}
    </StyledButton>
  );
};

export default Button;
