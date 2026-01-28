interface MenuHeaderProps {
  name: string;
}

export default function MenuHeader({ name }: MenuHeaderProps) {
  return (
    <header className="menu-header">
      <h1>🍕 {name} 🍕</h1>
      <p className="tagline">Autentiska italienska pizzor</p>
    </header>
  );
}

