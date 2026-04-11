import classNames from "classnames";
import { Plus } from "lucide-react";
import { categories } from "../data/categories";
import type { SubmitEvent } from "react";
import type { CardCategory, CardRarity } from "../hooks/useAddCardForm";

export interface AddCardFormProps {
  title: string;
  setTitle: (value: string) => void;
  imageUrl: string;
  setImageUrl: (value: string) => void;
  description: string;
  setDescription: (value: string) => void;
  category: CardCategory;
  setCategory: (value: CardCategory) => void;
  power: number;
  setPower: (value: number) => void;
  defense: number;
  setDefense: (value: number) => void;
  speed: number;
  setSpeed: (value: number) => void;
  rarity: CardRarity;
  setRarity: (value: CardRarity) => void;
  onSubmit: (e: SubmitEvent<HTMLFormElement>) => void;
  onReset: () => void;
  isSubmitDisabled: boolean;
}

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
  onSubmit,
  onReset,
  isSubmitDisabled,
}: AddCardFormProps) {
  return (
    <form
      id="add-card-form"
      onSubmit={onSubmit}
      className="p-4 space-y-4 border border-(--border) rounded-2xl bg-(--code-bg) text-(--text-h) shadow-(--shadow)"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col space-y-2">
          <p className="flex">Title</p>
          <input
            className="bg-(--bg) text-(--text-h) rounded-xl py-1 px-2 border border-(--border) focus:border-blue-500 outline-none"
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
            className="bg-(--bg) text-(--text-h) rounded-xl py-1 px-2 border border-(--border) focus:border-blue-500 outline-none"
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
          className="w-full px-3 py-2 text-sm bg-(--bg) text-(--text-h) border border-(--border) focus:border-blue-500 rounded-lg resize-none h-20 outline-none"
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
                onClick={() => setCategory(cat.value as CardCategory)}
                data-selected={category === cat.value}
                className={classNames(
                  "flex flex-col items-center gap-1 p-2 rounded-lg border border-(--border) hover:border-blue-500 cursor-pointer",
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
            onChange={(e) => setRarity(e.target.value as CardRarity)}
            className="w-full bg-(--bg) text-(--text-h) rounded-xl py-1 px-2 border border-(--border) focus:border-blue-500 outline-none"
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
          disabled={isSubmitDisabled}
          className="bg-(--accent) text-white py-2 px-4 rounded-lg hover:opacity-90 cursor-pointer flex items-center disabled:opacity-50 disabled:cursor-default"
        >
          <Plus size={24} className="inline-block mr-2" />
          Add Card
        </button>
        <button
          type="button"
          onClick={onReset}
          className="bg-(--bg) text-(--text-h) py-2 px-4 rounded-lg border border-(--border) hover:bg-(--accent-bg) cursor-pointer"
        >
          Reset
        </button>
      </div>
    </form>
  );
}
