import { useQuery } from "@tanstack/react-query";
import { getCharacters } from "./api/getCharacters";
import CharacterCard from "./components/atoms/CharacterCard/idex";
import CharactersContainer from "./components/molecules/CharactersContainer";
import { useCharactersStore } from "./store/charactersStore";
import ButtonsControl from "./components/molecules/ButtonsControl";

export default function App() {
  const { filters } = useCharactersStore();
  const { data, isLoading, error } = useQuery({
    queryKey: ["characters", filters],
    queryFn: () => getCharacters(filters),
  });

  if (isLoading) return <p>Carregando...</p>;
  if (error) return <p>Erro ao carregar os dados.</p>;

  return (
    <div>
      <h1>Lista de Personagens</h1>
      <CharactersContainer>
        {data?.results.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </CharactersContainer>
      <ButtonsControl />
    </div>
  );
}
