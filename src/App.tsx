import "./App.css";
import { useCallback, useState } from "react";
import { Plus, X } from "lucide-react";
import { cards as cardsData } from "./data/cards";
import { Card } from "./types/CardType";
import { CardItem } from "./components/Card";
import { AddCardForm } from "./components/AddCardForm";
import { Header } from "./components/Header";
import { CardGrid } from "./components/CardGrid";
import { useDragAndDrop } from "./hooks/useDragAndDrop";

function App() {
  const [cards, setCards] = useState<Card[]>(cardsData);
  const [showAddForm, setShowAddForm] = useState(false);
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
  const [isSoundOn, setIsSoundOn] = useState(false);

  const toggleSound = () => {
    setIsSoundOn((prev) => !prev);
  };

  const reorderCards = useCallback((fromIndex: number, toIndex: number) => {
    setCards((prev) => {
      const newCards = [...prev];
      const [draggedCard] = newCards.splice(fromIndex, 1);
      newCards.splice(toIndex, 0, draggedCard);
      return newCards;
    });
  }, []);

  const { isDragging, handleDragStart, handleDragOver, handleDragEnd } =
    useDragAndDrop(reorderCards);

  const addCard = (newCard: Card) => {
    setCards([...cards, newCard]);
  };

  const deleteCard = (id: string) => {
    setCards(cards.filter((card) => card.id !== id));
  };

  const toggleAddForm = () => {
    setShowAddForm(!showAddForm);
  };

  const toggleFavorite = (id: string) => {
    setCards((prev) =>
      prev.map((card) =>
        card.id === id ? { ...card, isFavorite: !card.isFavorite } : card,
      ),
    );
  };

  const totalCards = cards.length;
  const favoriteCards = cards.filter((card) => card.isFavorite === true).length;

  return (
    <div className="app flex flex-col items-center gap-4">
      <Header
        totalCards={totalCards}
        favoriteCards={favoriteCards}
        isSoundOn={isSoundOn}
        toggleSound={toggleSound}
      />
      <main className="container flex flex-col items-center gap-4">
        <button
          onClick={toggleAddForm}
          className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 cursor-pointer flex items-center"
        >
          {showAddForm ? (
            <>
              <X size={24} className="inline-block mr-2" />
              Close Form
            </>
          ) : (
            <>
              <Plus size={24} className="inline-block mr-2" />
              Add Card
            </>
          )}
        </button>
        {showAddForm && (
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
        )}
        <CardGrid
          cards={cards}
          onDelete={deleteCard}
          onToggleFavorite={toggleFavorite}
          isDragging={isDragging}
          handleDragStart={handleDragStart}
          handleDragOver={handleDragOver}
          handleDragEnd={handleDragEnd}
          isSoundOn={isSoundOn}
        />
      </main>
    </div>
  );
}

export default App;
