// TODO: Importera nödvändiga komponenter (MenuHeader, MenuFooter, PizzaCard)
// TODO: Importera Pizza-typen från '../data/pizzas'
import MenuHeader from "./MenuHeader";
import MenuFooter from "./MenuFooter";
import {type Pizza } from "../data/pizzas";
import PizzaCard from "./PizzaCard";

interface PizzaMenuProps {
  pizzas: Pizza[];
  restaurantName: string;
}

export default function PizzaMenu({ pizzas, restaurantName }: PizzaMenuProps) {
  // TODO: Implementera komponenten
  // - Rendera MenuHeader med restaurangnamnet
  // - Mappa över pizzas-arrayen och rendera PizzaCard för varje pizza
  // - Rendera MenuFooter med antal pizzor
  return (
    <div>
    <MenuHeader name={restaurantName}/>
    {pizzas.map((pizza) => 
      <PizzaCard 
        name={pizza.name}
        ingredients={pizza.ingredients}
        price={pizza.price}
        image={pizza.image}
        isVegetarian={pizza.isVegetarian}
      />
    )}
    
    <MenuFooter totalPizzas={pizzas.length}/>
    </div>
  )
}

