interface IngredientListProps {
  ingredients: string[];
}

function IngredientList({ ingredients }: IngredientListProps) {
  // TODO: Implementera komponenten
  // - Mappa över ingredients-arrayen och rendera varje ingrediens som en <li>
  // - Glöm inte key-propen!
  return (
    <ul>
    {ingredients.map((ingredient, index) => (
      <li key={index}>{ingredient}</li>
    ))}
    </ul>
  );
}

export default IngredientList;
