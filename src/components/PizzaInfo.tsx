// TODO: Importera IngredientList-komponenten

interface PizzaInfoProps {
  name: string;
  ingredients: string[];
  isVegetarian: boolean;
}

function PizzaInfo({ name, ingredients, isVegetarian }: PizzaInfoProps) {
  // TODO: Implementera komponenten
  // - Visa pizzans namn (visa en vegetarisk ikon om isVegetarian är true)
  // - Rendera IngredientList med ingredients-arrayen
  return null;
}

export default PizzaInfo;
