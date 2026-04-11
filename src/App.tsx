import "./App.css";
import { Plus, X } from "lucide-react";
import { cards as cardsData } from "./data/cards";
import { AddCardForm } from "./components/AddCardForm";
import { Header } from "./components/Header";
import { CardGrid } from "./components/CardGrid";
import { useDragAndDrop } from "./hooks/useDragAndDrop";
import { useAddCardForm } from "./hooks/useAddCardForm";
import { useAddCardSubmit } from "./hooks/useAddCardSubmit";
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

  const {
    title,
    setTitle,
    imageUrl,
    setImageUrl,
    description,
    setDescription,
    category,
    setCategory,
    power,
    setPower,
    defense,
    setDefense,
    speed,
    setSpeed,
    rarity,
    setRarity,
    showAddForm,
    toggleAddForm,
    resetForm,
  } = useAddCardForm();

  const { isSubmitDisabled, handleSubmit } = useAddCardSubmit({
    title,
    imageUrl,
    description,
    category,
    power,
    defense,
    speed,
    rarity,
    onAddCard: addCard,
    onAfterSubmit: resetForm,
  });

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
            onSubmit={handleSubmit}
            onReset={resetForm}
            isSubmitDisabled={isSubmitDisabled}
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
