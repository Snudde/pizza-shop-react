export interface Pizza {
  id: number;
  name: string;
  ingredients: string[];
  price: number;
  isVegetarian: boolean;
  image: string;
}

export const pizzas: Pizza[] = [
  {
    id: 1,
    name: "Margherita",
    ingredients: ["Tomatsås", "Mozzarella", "Basilika", "Olivolja"],
    price: 89,
    isVegetarian: true,
    image: "/napolitana.webp"
  },
  {
    id: 2,
    name: "Pepperoni",
    ingredients: ["Tomatsås", "Mozzarella", "Pepperoni"],
    price: 109,
    isVegetarian: false,
    image: "/pepperoni.webp"
  },
  {
    id: 3,
    name: "Hawaii",
    ingredients: ["Tomatsås", "Mozzarella", "Skinka", "Ananas"],
    price: 99,
    isVegetarian: false,
    image: "/hawaiian.webp"
  },
  {
    id: 4,
    name: "Vegetariana",
    ingredients: ["Tomatsås", "Mozzarella", "Paprika", "Champinjoner", "Lök", "Oliver"],
    price: 95,
    isVegetarian: true,
    image: "/ital_veggie.webp"
  },
  {
    id: 5,
    name: "Quattro Formaggi",
    ingredients: ["Tomatsås", "Mozzarella", "Gorgonzola", "Parmesan", "Ricotta"],
    price: 115,
    isVegetarian: true,
    image: "/four_cheese.webp"
  },
  {
    id: 6,
    name: "Mediterraneo",
    ingredients: ["Tomatsås", "Mozzarella", "Soltorkade tomater", "Fetaost", "Oliver"],
    price: 105,
    isVegetarian: true,
    image: "/mediterraneo.webp"
  }
];
