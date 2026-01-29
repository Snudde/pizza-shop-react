// TODO: Importera IngredientList-komponenten
import IngredientList from "./IngredientList";

interface PizzaInfoProps {
  name: string;
  ingredients: string[];
  isVegetarian: boolean;
}

export default function PizzaInfo({ name, ingredients, isVegetarian }: PizzaInfoProps) {
  // TODO: Implementera komponenten
  // - Visa pizzans namn (visa en vegetarisk ikon om isVegetarian är true)
  // - Rendera IngredientList med ingredients-arrayen
  return (
    <>
    <p>{isVegetarian ? "🌿" : ""}</p>
    <h3 className="text-lg">Name: {name}</h3>
    <p>Ingredients:</p>
    <IngredientList ingredients={ingredients}/>
    </>
  );
}

