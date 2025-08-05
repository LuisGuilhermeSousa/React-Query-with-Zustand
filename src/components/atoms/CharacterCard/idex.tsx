import { CharacterCardContainer } from "./styles";
import type { Character } from "../../../interface";

interface ICharacterCardProps {
  character: Character;
}

const CharacterCard = ({ character }: ICharacterCardProps) => {
  return (
    <CharacterCardContainer>
      <img
        className="character-image"
        src={character.image}
        alt={character.name}
        width={50}
      />

      <div className="text">
        <p className="field">Nome:</p>
        <span>{character.name}</span>
      </div>
      <div className="text">
        <p className="field">Status:</p>
        <span>{character.status}</span>
      </div>
      <div className="text">
        <p className="field">Espécie:</p>
        <span>{character.species}</span>
      </div>
    </CharacterCardContainer>
  );
};

export default CharacterCard;
