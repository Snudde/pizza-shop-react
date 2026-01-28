// TODO: Importera nödvändiga komponenter (PizzaImage, PizzaInfo, PizzaPrice)

interface PizzaCardProps {
  name: string;
  ingredients: string[];
  price: number;
  isVegetarian: boolean;
  image: string;
}

function PizzaCard({ name, ingredients, price, isVegetarian, image }: PizzaCardProps) {
  // TODO: Implementera komponenten
  // - Rendera PizzaImage med image
  // - Rendera PizzaInfo med name, ingredients och isVegetarian
  // - Rendera PizzaPrice med price
  return null;
}

export default PizzaCard;
