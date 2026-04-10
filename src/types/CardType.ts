export type Card = {
  id: string;
  title: string;
  imageUrl: string;
  description: string;
  stats: {
    power: number;
    defense: number;
    speed: number;
    rarity: "common" | "rare" | "epic" | "legendary";
  };
  category: "fire" | "water" | "earth" | "air";
  isFavorite?: boolean;
};
