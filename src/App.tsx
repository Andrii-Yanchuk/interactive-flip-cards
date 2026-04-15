import "./App.css";
import { Plus, X } from "lucide-react";
import { useState } from "react";
import { cards as cardsData } from "./data/cards";
import { AddCardForm } from "./components/AddCardForm";
import { Header } from "./components/Header";
import { CardGrid } from "./components/CardGrid";
import { useDragAndDrop } from "./hooks/useDragAndDrop";
import { useCardCollection } from "./hooks/useCardCollection";
import { useSoundToggle } from "./hooks/useSoundToggle";
import { useTheme } from "./hooks/useTheme";

function App() {
  const { isDark, toggleTheme } = useTheme();

  const {
    cards,
    totalCards,
    favoriteCards,
    addCard,
    deleteCard,
    toggleFavorite,
    reorderCards,
  } = useCardCollection({ initialCards: cardsData });

  const { isSoundOn, toggleSound } = useSoundToggle();

  const [showAddForm, setShowAddForm] = useState(false);
  const toggleAddForm = () => setShowAddForm((prev) => !prev);

  const { isDragging, handleDragStart, handleDragOver, handleDragEnd } =
    useDragAndDrop(reorderCards);

  return (
    <div className="app flex flex-col items-center gap-4">
      <Header
        totalCards={totalCards}
        favoriteCards={favoriteCards}
        isSoundOn={isSoundOn}
        toggleSound={toggleSound}
        isDark={isDark}
        toggleTheme={toggleTheme}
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
        {showAddForm && <AddCardForm onAddCard={addCard} />}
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
