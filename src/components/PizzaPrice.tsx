interface PizzaPriceProps {
  price: number;
}

export default function PizzaPrice({ price }: PizzaPriceProps) {
  // TODO: Implementera komponenten
  // - Visa priset formaterat (t.ex. "89 kr")
  return <p>Price: {price} kr</p>;
}


