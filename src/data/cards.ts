import { Card } from "../types/CardType";
import DragonIMG from "../assets/dragon.png";
import WaterIMG from "../assets/water.png";
import EarthIMG from "../assets/mountain.png";
import PhoenixIMG from "../assets/phoenix.png";
import AirVortexIMG from "../assets/air-vortex.png";

export const cards: Card[] = [
  {
    id: "1",
    title: "Fire Dragon",
    image: DragonIMG,
    description: "Ancient dragon wielding unstoppable volcanic fire.",
    stats: {
      power: 95,
      defense: 70,
      speed: 80,
      rarity: "legendary",
    },
    category: "fire",
    isFavorite: true,
  },
  {
    id: "2",
    title: "Water Guardian",
    image: WaterIMG,
    description: "Ocean protector commanding tides and crushing waves.",
    stats: {
      power: 85,
      defense: 90,
      speed: 75,
      rarity: "epic",
    },
    category: "water",
    isFavorite: false,
  },
  {
    id: "3",
    title: "Earth Titan",
    image: EarthIMG,
    description: "Unwavering force of mountains and earth",
    stats: {
      power: 80,
      defense: 98,
      speed: 40,
      rarity: "rare",
    },
    category: "earth",
    isFavorite: false,
  },
  {
    id: "4",
    title: "Fire Phoenix",
    image: PhoenixIMG,
    description: "Reborn in flames, striking fast as lightning.",
    stats: {
      power: 88,
      defense: 60,
      speed: 99,
      rarity: "legendary",
    },
    category: "fire",
    isFavorite: true,
  },
  {
    id: "5",
    title: "Air Vortex",
    image: AirVortexIMG,
    description: "Swift wind spirit that tears through the skies.",
    stats: {
      power: 78,
      defense: 65,
      speed: 92,
      rarity: "common",
    },
    category: "air",
    isFavorite: false,
  },
];
