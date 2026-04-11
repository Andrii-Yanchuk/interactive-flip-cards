import { useCallback, type FormEvent } from "react";
import { Card } from "../types/CardType";
import type { CardCategory, CardRarity } from "./useAddCardForm";

export interface UseAddCardSubmitOptions {
  title: string;
  imageUrl: string;
  description: string;
  category: CardCategory;
  power: number;
  defense: number;
  speed: number;
  rarity: CardRarity;
  onAddCard: (card: Card) => void;
  onAfterSubmit?: () => void;
}

export interface UseAddCardSubmitResult {
  isSubmitDisabled: boolean;
  handleSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

const placeholderImages = [
  "./images/dragon.png",
  "./images/water.png",
  "./images/mountain.png",
  "./images/phoenix.png",
  "./images/air-vortex.png",
];

function getPlaceholderImage(): string {
  return placeholderImages[
    Math.floor(Math.random() * placeholderImages.length)
  ];
}

export function useAddCardSubmit({
  title,
  imageUrl,
  description,
  category,
  power,
  defense,
  speed,
  rarity,
  onAddCard,
  onAfterSubmit,
}: UseAddCardSubmitOptions): UseAddCardSubmitResult {
  const isSubmitDisabled = !title.trim();

  const handleSubmit = useCallback(
    (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      if (!title.trim()) return;

      const image = imageUrl.trim() || getPlaceholderImage();

      const newCard: Card = {
        id: Date.now().toString(),
        title: title.trim(),
        imageUrl: image,
        description: description.trim(),
        stats: {
          power,
          defense,
          speed,
          rarity,
        },
        category,
        isFavorite: false,
      };

      onAddCard(newCard);
      onAfterSubmit?.();
    },
    [
      title,
      imageUrl,
      description,
      category,
      power,
      defense,
      speed,
      rarity,
      onAddCard,
      onAfterSubmit,
    ],
  );

  return {
    isSubmitDisabled,
    handleSubmit,
  };
}
