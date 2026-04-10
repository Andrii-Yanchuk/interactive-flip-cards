import { Card } from "@/types/CardType";
import classNames from "classnames";
import {
  Star,
  Droplets,
  Flame,
  MountainIcon,
  Wind,
  Trash2,
} from "lucide-react";
import { StatBar } from "./StatBar";
import cardSfx from "../assets/sound/card.wav";
import wehSfx from "../assets/sound/weh.wav";
import useSound from "use-sound";

const categoryConfig = {
  fire: {
    icon: Flame,
    label: "Fire",
    className: "bg-[var(--fire)] text-white",
  },
  water: {
    icon: Droplets,
    label: "Water",
    className: "bg-[var(--water)] text-white",
  },
  earth: {
    icon: MountainIcon,
    label: "Earth",
    className: "bg-[var(--earth)] text-white",
  },
  air: {
    icon: Wind,
    label: "Air",
    className: "bg-[var(--air)] text-white",
  },
};

const rarityClasses = {
  common: "bg-slate-500",
  rare: "bg-blue-500",
  epic: "bg-purple-600",
  legendary: "bg-yellow-500",
};

export function CardItem({
  card,
  onDelete,
  onToggleFavorite,
}: {
  card: Card;
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}) {
  const [playCard] = useSound(cardSfx);
  const [playWeh] = useSound(wehSfx);

  const category = categoryConfig[card.category];
  const CategoryIcon = category.icon;
  return (
    <div
      className="group w-120 h-100 perspective"
      onMouseEnter={() => playCard()}
      onMouseLeave={() => playWeh()}
    >
      <div className="relative w-full h-full transition-transform duration-500 transform-style preserve-3d group-hover:rotate-y-180">
        {/* FRONT */}
        <div className="absolute w-full h-full backface-hidden rounded-2xl bg-[#1F2937]">
          <Star
            size={34}
            className={classNames("text-yellow-500 absolute right-2 top-2", {
              "fill-yellow-500": card.isFavorite,
            })}
          />

          <img src={card.imageUrl} alt={card.title} />

          <div
            className={classNames(
              "flex items-center gap-2 w-fit p-2 rounded-lg mt-6 ml-3 mb-6",
              category.className,
            )}
          >
            <CategoryIcon size={24} />
            <p>{category.label}</p>
          </div>

          <h3 className="text-xl font-bold text-white">{card.title}</h3>
        </div>

        {/* BACK */}
        <div className="absolute w-full h-full backface-hidden rotate-y-180 rounded-2xl bg-gray-800 p-4 text-white flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-xl ">{card.title}</h3>
            <div className="flex items-center gap-2">
              <button onClick={() => onToggleFavorite(card.id)}>
                <Star
                  size={34}
                  className={classNames("text-yellow-500 cursor-pointer", {
                    "fill-yellow-500": card.isFavorite,
                  })}
                />
              </button>
              <div
                className={classNames(
                  "w-fit rounded-3xl py-2 px-3 font-bold text-sm text-white",
                  rarityClasses[card.stats.rarity],
                )}
              >
                {card.stats.rarity[0].toUpperCase() +
                  card.stats.rarity.slice(1)}
              </div>
            </div>
          </div>

          <p className="mb-4">{card.description}</p>

          <StatBar
            power={card.stats.power}
            defense={card.stats.defense}
            speed={card.stats.speed}
          />

          <button
            onClick={() => onDelete(card.id)}
            className="w-full py-2 rounded-lg bg-red-500 text-white font-bold hover:bg-red-600 cursor-pointer transition-colors flex items-center justify-center gap-2 mt-auto"
          >
            <Trash2 size={20} />
            Delete Card
          </button>
        </div>
      </div>
    </div>
  );
}
