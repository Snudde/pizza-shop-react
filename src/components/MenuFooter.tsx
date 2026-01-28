interface MenuFooterProps {
  totalPizzas: number;
}

export default function MenuFooter({ totalPizzas }: MenuFooterProps) {
  return (
    <footer className="menu-footer">
      <p>Vi har {totalPizzas} olika pizzor på vår meny!</p>
      <p className="hours">Öppet: Mån-Fre 11:00-22:00 | Lör-Sön 12:00-23:00</p>
    </footer>
  );
}

