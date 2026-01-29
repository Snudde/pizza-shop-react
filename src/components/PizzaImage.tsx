interface PizzaImageProps {
  image: string;
}

export default function PizzaImage({ image }: PizzaImageProps) {
  // TODO: Implementera komponenten
  // - Visa bilden med en <img> tagg
  // - Använd className="pizza-image" på wrappern
  return <div className="pizza-image">
    <img src={image}/>
  </div>
}

