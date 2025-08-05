import styled from "styled-components";

export const CharacterCardContainer = styled.div`
  display: flex;
  flex-direction: column;

  border: 1px solid #c4c4c4;
  border-radius: 24px;
  padding: 1rem;
  width: fit-content;

  .character-image {
    width: 15rem;
    height: 15rem;
    border-radius: 8px;
  }

  .text {
    display: flex;
    align-items: center;
    gap: 0.5rem;

    p {
      font: 600 1rem/100% Helvetica, sans-serif;
    }

    span {
      font: 500 1rem/100% Helvetica, sans-serif;
    }
  }
`;
