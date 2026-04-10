import "./App.css";
import { useState } from "react";
import { Plus } from "lucide-react";
import { cards as cardsData } from "./data/cards";
import { Card } from "./types/CardType";
import { CardItem } from "./components/Card";
import { AddCardForm } from "./components/AddCardForm";

function App() {
  const [cards, setCards] = useState<Card[]>(cardsData);
  const [title, setTitle] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("fire");
  const [power, setPower] = useState(50);
  const [defense, setDefense] = useState(50);
  const [speed, setSpeed] = useState(50);
  const [rarity, setRarity] = useState<
    "common" | "rare" | "epic" | "legendary"
  >("common");

  const addCard = (newCard: Card) => {
    setCards([...cards, newCard]);
  };

  const deleteCard = (id: string) => {
    setCards(cards.filter((card) => card.id !== id));
  };

  return (
    <main className="app flex flex-col items-center gap-4 py-8">
      <button className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 cursor-pointer flex items-center  ">
        <Plus size={24} className="inline-block mr-2" />
        Add Card
      </button>

      <AddCardForm
        title={title}
        setTitle={setTitle}
        imageUrl={imageUrl}
        setImageUrl={setImageUrl}
        description={description}
        setDescription={setDescription}
        category={category}
        setCategory={setCategory}
        power={power}
        setPower={setPower}
        defense={defense}
        setDefense={setDefense}
        speed={speed}
        setSpeed={setSpeed}
        rarity={rarity}
        setRarity={setRarity}
        onAddCard={addCard}
      />

      {cards.map((card) => (
        <CardItem key={card.id} card={card} onDelete={deleteCard} />
      ))}
    </main>
  );
}

export default App;
