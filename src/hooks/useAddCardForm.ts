import { useCallback, useMemo, useState } from "react";

export type CardCategory = "fire" | "water" | "earth" | "air";
export type CardRarity = "common" | "rare" | "epic" | "legendary";

export interface AddCardFormState {
  title: string;
  imageUrl: string;
  description: string;
  category: CardCategory;
  power: number;
  defense: number;
  speed: number;
  rarity: CardRarity;
  showAddForm: boolean;
}

export interface UseAddCardFormResult extends AddCardFormState {
  setTitle: (value: string) => void;
  setImageUrl: (value: string) => void;
  setDescription: (value: string) => void;
  setCategory: (value: CardCategory) => void;
  setPower: (value: number) => void;
  setDefense: (value: number) => void;
  setSpeed: (value: number) => void;
  setRarity: (value: CardRarity) => void;
  toggleAddForm: () => void;
  resetForm: () => void;
}

export function useAddCardForm(): UseAddCardFormResult {
  const [title, setTitle] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<CardCategory>("fire");
  const [power, setPower] = useState(50);
  const [defense, setDefense] = useState(50);
  const [speed, setSpeed] = useState(50);
  const [rarity, setRarity] = useState<CardRarity>("common");
  const [showAddForm, setShowAddForm] = useState(false);

  const resetForm = useCallback(() => {
    setTitle("");
    setImageUrl("");
    setDescription("");
    setCategory("fire");
    setPower(50);
    setDefense(50);
    setSpeed(50);
    setRarity("common");
  }, []);

  const toggleAddForm = useCallback(() => {
    setShowAddForm((prev) => !prev);
  }, []);

  return useMemo(
    () => ({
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
    }),
    [
      title,
      imageUrl,
      description,
      category,
      power,
      defense,
      speed,
      rarity,
      showAddForm,
      toggleAddForm,
      resetForm,
    ],
  );
}
