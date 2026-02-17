import styled from "styled-components";

const Card = styled.div`
  background: #1f1f1f;
  padding: 20px;
  border-radius: 6px;
  min-width: 220px;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.08);
  }
`;

export default Card;
