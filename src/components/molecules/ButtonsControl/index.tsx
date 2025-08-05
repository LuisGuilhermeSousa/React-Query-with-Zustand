import { ButtonsControlContainer, Button } from "./styles";
import { useCharactersStore } from "../../../store/charactersStore";

const ButtonsControl = () => {
  const { filters, setFilters } = useCharactersStore();

  const goToPrevPage = () => {
    if (!filters || filters.page <= 1) return;
    setFilters({ ...filters, page: filters.page - 1 });
  };

  const goToNextPage = () => {
    if (!filters) return;
    setFilters({ ...filters, page: filters.page + 1 });
  };

  console.log(filters);

  return (
    <ButtonsControlContainer>
      <Button onClick={goToPrevPage}>Página anterior</Button>
      <span>Página atual: {filters?.page}</span>
      <Button onClick={goToNextPage}>Próxima página</Button>
    </ButtonsControlContainer>
  );
};

export default ButtonsControl;
