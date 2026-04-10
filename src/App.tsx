import "./App.css";
import { CardItem } from "./components/Card";
import { cards } from "./data/cards";

function App() {
  return (
    <main className="app flex flex-col items-center gap-4 py-8">
      {cards.map((card) => (
        <CardItem key={card.id} card={card} />
      ))}
    </main>
  );
}

export default App;
