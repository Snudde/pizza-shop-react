// TODO: Importera nödvändiga komponenter (PizzaImage, PizzaInfo, PizzaPrice)
import PizzaImage from "./PizzaImage";
import PizzaInfo from "./PizzaInfo";
import PizzaPrice from "./PizzaPrice";

interface PizzaCardProps {
  name: string;
  ingredients: string[];
  price: number;
  isVegetarian: boolean;
  image: string;
}

export default function PizzaCard({ name, ingredients, price, isVegetarian, image }: PizzaCardProps) {
  // TODO: Implementera komponenten
  // - Rendera PizzaImage med image
  // - Rendera PizzaInfo med name, ingredients och isVegetarian
  // - Rendera PizzaPrice med price
  return (
    <div className="justify-center items-center flex-col text-center border-2 border-solid border-amber-200 mb-px bg-amber-100">
    <PizzaImage image={image} />
   <PizzaInfo name={name} ingredients={ingredients} isVegetarian={isVegetarian}/>
    <PizzaPrice price={price} />


    </div>
  )
}

