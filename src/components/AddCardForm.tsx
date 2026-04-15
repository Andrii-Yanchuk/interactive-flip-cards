import classNames from "classnames";
import { Plus } from "lucide-react";
import { categories } from "../data/categories";
import type { Card } from "../types/CardType";
import { useForm } from "react-hook-form";
import type { CardCategory, CardRarity } from "../types/CardFormTypes";

export interface AddCardFormProps {
  onAddCard: (card: Card) => void;
}

type FormValues = {
  title: string;
  imageUrl: string;
  description: string;
  category: CardCategory;
  power: number;
  defense: number;
  speed: number;
  rarity: CardRarity;
};

export function AddCardForm({ onAddCard }: AddCardFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      title: "",
      imageUrl: "",
      description: "",
      category: "fire" as CardCategory,
      power: 50,
      defense: 50,
      speed: 50,
      rarity: "common" as CardRarity,
    },
  });

  const category = watch("category");
  const power = watch("power");
  const defense = watch("defense");
  const speed = watch("speed");
  const rarity = watch("rarity");

  const onSubmit = (data: FormValues) => {
    const placeholderImages = [
      "./images/dragon.png",
      "./images/water.png",
      "./images/mountain.png",
      "./images/phoenix.png",
      "./images/air-vortex.png",
    ];

    const image =
      data.imageUrl.trim() ||
      placeholderImages[Math.floor(Math.random() * placeholderImages.length)];

    const newCard: Card = {
      id: crypto.randomUUID(),
      title: data.title.trim(),
      imageUrl: image,
      description: data.description.trim(),
      category: data.category,
      stats: {
        power: data.power,
        defense: data.defense,
        speed: data.speed,
        rarity: data.rarity,
      },
      isFavorite: false,
    };

    onAddCard(newCard);
    reset();
  };

  return (
    <form
      id="add-card-form"
      onSubmit={handleSubmit(onSubmit)}
      className="p-4 space-y-4 border border-(--border) rounded-2xl bg-(--code-bg) text-(--text-h) shadow-(--shadow)"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col space-y-2">
          <p className="flex">Title</p>
          <input
            className="bg-(--bg) text-(--text-h) rounded-xl py-1 px-2 border border-(--border) focus:border-blue-500 outline-none"
            id="title"
            {...register("title", { required: "Title is required" })}
            placeholder="Enter name"
          />
        </div>

        <div className="flex flex-col space-y-2">
          <p className="flex">Image URL (optional)</p>
          <input
            className="bg-(--bg) text-(--text-h) rounded-xl py-1 px-2 border border-(--border) focus:border-blue-500 outline-none"
            id="imageUrl"
            {...register("imageUrl")}
            placeholder="https://example.com/image.jpg"
          />
        </div>
      </div>

      <div className="flex flex-col space-y-2">
        <p className="flex">Description</p>
        <textarea
          id="description"
          placeholder="Describe your creature..."
          {...register("description")}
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
                onClick={() => setValue("category", cat.value as CardCategory)}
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
            {...register("power")}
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
            {...register("defense")}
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
            {...register("speed")}
            className="w-full accent-primary"
          />
        </div>
        <div className="space-y-2">
          <p>Rarity: {rarity}</p>
          <select
            id="rarity"
            {...register("rarity")}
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
          disabled={isSubmitting || !watch("title").trim()}
          className="bg-(--accent) text-white py-2 px-4 rounded-lg hover:opacity-90 cursor-pointer flex items-center disabled:opacity-50 disabled:cursor-default"
        >
          <Plus size={24} className="inline-block mr-2" />
          Add Card
        </button>
        <button
          type="button"
          onClick={() => reset()}
          className="bg-(--bg) text-(--text-h) py-2 px-4 rounded-lg border border-(--border) hover:bg-(--accent-bg) cursor-pointer"
        >
          Reset
        </button>
      </div>
    </form>
  );
}
