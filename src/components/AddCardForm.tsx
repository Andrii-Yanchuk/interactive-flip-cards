import classNames from "classnames";
import { Plus } from "lucide-react";
import { categories } from "../data/categories";
import { Card } from "@/types/CardType";

interface AddFormProps {
  title: string;
  setTitle: (value: string) => void;
  imageUrl: string;
  setImageUrl: (value: string) => void;
  description: string;
  setDescription: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
  power: number;
  setPower: (value: number) => void;
  defense: number;
  setDefense: (value: number) => void;
  speed: number;
  setSpeed: (value: number) => void;
  rarity: "common" | "rare" | "epic" | "legendary";
  setRarity: (value: "common" | "rare" | "epic" | "legendary") => void;
  onAddCard: (card: Card) => void;
}

const placeholderImage = [
  "./images/dragon.png",
  "./images/water.png",
  "./images/mountain.png",
  "./images/phoenix.png",
  "./images/air-vortex.png",
];

export function AddCardForm({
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
  onAddCard,
}: AddFormProps) {
  const resetForm = () => {
    setTitle("");
    setImageUrl("");
    setDescription("");
    setCategory("fire");
    setPower(50);
    setDefense(50);
    setSpeed(50);
    setRarity("common");
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!title.trim()) return;

    const image =
      imageUrl.trim() ||
      placeholderImage[Math.floor(Math.random() * placeholderImage.length)];

    const newCard = {
      id: Date.now().toString(),
      title: title.trim(),
      imageUrl: image,
      description: description.trim(),
      stats: {
        power: power,
        defense: defense,
        speed: speed,
        rarity: rarity,
      },
      category: category as "fire" | "water" | "earth" | "air",
    };

    onAddCard(newCard);
    resetForm();
    console.log(newCard);
  };
  return (
    <form
      id="add-card-form"
      onSubmit={handleSubmit}
      className="p-4 space-y-4 border border-[color:var(--border)] rounded-2xl bg-[var(--code-bg)] text-[color:var(--text-h)] shadow-[var(--shadow)]"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col space-y-2">
          <p className="flex">Title</p>
          <input
            className="bg-[var(--bg)] text-[color:var(--text-h)] rounded-xl py-1 px-2 border border-[color:var(--border)] focus:border-blue-500 outline-none"
            id="title"
            placeholder="Enter name"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="flex flex-col space-y-2">
          <p className="flex">Image URL (optional)</p>
          <input
            className="bg-[var(--bg)] text-[color:var(--text-h)] rounded-xl py-1 px-2 border border-[color:var(--border)] focus:border-blue-500 outline-none"
            id="imageUrl"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="https://example.com/image.jpg"
          />
        </div>
      </div>

      <div className="flex flex-col space-y-2">
        <p className="flex">Description</p>
        <textarea
          id="description"
          placeholder="Describe your creature..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full px-3 py-2 text-sm bg-[var(--bg)] text-[color:var(--text-h)] border border-[color:var(--border)] focus:border-blue-500 rounded-lg resize-none h-20 outline-none"
        />
      </div>

      <div className="flex flex-col space-y-2">
        <p className="flex">Category</p>
        <div className="grid grid-cols-4 gap-2">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => setCategory(cat.value)}
                data-selected={category === cat.value}
                className={classNames(
                  "flex flex-col items-center gap-1 p-2 rounded-lg border border-[color:var(--border)] hover:border-blue-500 cursor-pointer",
                  "transition-all duration-200 hover:border-primary/50",
                  cat.className,
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="text-xs font-medium">{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="space-y-2">
          <p>Power: {power}</p>
          <input
            id="power"
            type="range"
            min="1"
            max="100"
            value={power}
            onChange={(e) => setPower(Number(e.target.value))}
            className="w-full accent-primary"
          />
        </div>
        <div className="space-y-2">
          <p>Defense: {defense}</p>
          <input
            id="defense"
            type="range"
            min="1"
            max="100"
            value={defense}
            onChange={(e) => setDefense(Number(e.target.value))}
            className="w-full accent-primary"
          />
        </div>
        <div className="space-y-2">
          <p>Speed: {speed}</p>
          <input
            id="speed"
            type="range"
            min="1"
            max="100"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="w-full accent-primary"
          />
        </div>
        <div className="space-y-2">
          <p>Rarity: {rarity}</p>
          <select
            id="rarity"
            value={rarity}
            onChange={(e) =>
              setRarity(
                e.target.value as "common" | "rare" | "epic" | "legendary",
              )
            }
            className="w-full bg-[var(--bg)] text-[color:var(--text-h)] rounded-xl py-1 px-2 border border-[color:var(--border)] focus:border-blue-500 outline-none"
          >
            <option value="common">Common</option>
            <option value="rare">Rare</option>
            <option value="epic">Epic</option>
            <option value="legendary">Legendary</option>
          </select>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={!title.trim()}
          className="bg-[var(--accent)] text-white py-2 px-4 rounded-lg hover:opacity-90 cursor-pointer flex items-center disabled:opacity-50 disabled:cursor-default"
        >
          <Plus size={24} className="inline-block mr-2" />
          Add Card
        </button>
        <button
          type="button"
          onClick={resetForm}
          className="bg-[var(--bg)] text-[color:var(--text-h)] py-2 px-4 rounded-lg border border-[color:var(--border)] hover:bg-[var(--accent-bg)] cursor-pointer"
        >
          Reset
        </button>
      </div>
    </form>
  );
}
