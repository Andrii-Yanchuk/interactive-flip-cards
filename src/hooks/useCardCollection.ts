import { useCallback, useEffect, useMemo, useState } from "react";
import { Card } from "../types/CardType";

type StorageKey = string;

export interface UseCardCollectionOptions {
  initialCards: Card[];
  storageKey?: StorageKey;
}

export interface UseCardCollectionResult {
  cards: Card[];
  totalCards: number;
  favoriteCards: number;
  addCard: (newCard: Card) => void;
  deleteCard: (id: string) => void;
  toggleFavorite: (id: string) => void;
  reorderCards: (fromIndex: number, toIndex: number) => void;
  setCards: React.Dispatch<React.SetStateAction<Card[]>>;
}

function normalizeCards(cards: Card[]): Card[] {
  return cards.map((card) => ({
    ...card,
    isFavorite: card.isFavorite ?? false,
  }));
}

function loadCardsFromStorage(storageKey: StorageKey): Card[] | null {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return null;

    return normalizeCards(parsed as Card[]);
  } catch {
    return null;
  }
}

export function useCardCollection({
  initialCards,
  storageKey = "cards",
}: UseCardCollectionOptions): UseCardCollectionResult {
  const [cards, setCards] = useState<Card[]>(() => {
    const stored = loadCardsFromStorage(storageKey);
    return stored ?? normalizeCards(initialCards);
  });

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(cards));
    } catch {}
  }, [cards, storageKey]);

  const addCard = useCallback((newCard: Card) => {
    setCards((prev) => [
      ...prev,
      { ...newCard, isFavorite: newCard.isFavorite ?? false },
    ]);
  }, []);

  const deleteCard = useCallback((id: string) => {
    setCards((prev) => prev.filter((card) => card.id !== id));
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setCards((prev) =>
      prev.map((card) =>
        card.id === id ? { ...card, isFavorite: !card.isFavorite } : card,
      ),
    );
  }, []);

  const reorderCards = useCallback((fromIndex: number, toIndex: number) => {
    setCards((prev) => {
      const next = [...prev];
      const [dragged] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, dragged);
      return next;
    });
  }, []);

  const { totalCards, favoriteCards } = useMemo(() => {
    const total = cards.length;
    const favorites = cards.filter((c) => c.isFavorite === true).length;
    return { totalCards: total, favoriteCards: favorites };
  }, [cards]);

  return {
    cards,
    totalCards,
    favoriteCards,
    addCard,
    deleteCard,
    toggleFavorite,
    reorderCards,
    setCards,
  };
}
