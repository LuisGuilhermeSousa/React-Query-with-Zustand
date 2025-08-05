import { type ReactNode } from "react";

import { CharactersContainerContainer } from "./styles";

interface ICharactersContainerProps {
  children: ReactNode;
}

const CharactersContainer = ({ children }: ICharactersContainerProps) => {
  return (
    <CharactersContainerContainer>{children}</CharactersContainerContainer>
  );
};

export default CharactersContainer;
