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

interface CardItemProps {
  card: Card;
  index: number;
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  isDragging: boolean;
  handleDragStart: (e: React.DragEvent, index: number) => void;
  handleDragOver: (e: React.DragEvent, index: number) => void;
  handleDragEnd: () => void;
  isSoundOn: boolean;
}

export function CardItem({
  card,
  index,
  onDelete,
  onToggleFavorite,
  isDragging,
  handleDragStart,
  handleDragOver,
  handleDragEnd,
  isSoundOn,
}: CardItemProps) {
  const [playCard] = useSound(cardSfx);
  const [playWeh] = useSound(wehSfx);
  const safePlay = (playFn: () => void) => {
    if (isSoundOn) {
      playFn();
    }
  };

  const category = categoryConfig[card.category];
  const CategoryIcon = category.icon;
  return (
    <div
      className="group w-54 h-80 lg:w-110 lg:h-80 xl:w-80 perspective"
      onMouseEnter={() => safePlay(playCard)}
      onMouseLeave={() => safePlay(playWeh)}
      draggable
      onDragStart={(e) => handleDragStart(e, index)}
      onDragOver={(e) => handleDragOver(e, index)}
      onDragEnd={handleDragEnd}
    >
      <div
        className={classNames(
          "relative w-full h-full transition-transform duration-500 transform-style preserve-3d cursor-grab",
          !isDragging && "group-hover:rotate-y-180",
        )}
      >
        {/* FRONT */}
        <div className="absolute w-full h-full backface-hidden rounded-2xl bg-[var(--code-bg)] border border-[color:var(--border)] shadow-[var(--shadow)]">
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

          <h3 className="text-xl font-bold text-[color:var(--text-h)]">
            {card.title}
          </h3>
        </div>

        {/* BACK */}
        <div className="absolute w-full h-full backface-hidden rotate-y-180 rounded-2xl bg-[var(--code-bg)] border border-[color:var(--border)] shadow-[var(--shadow)] p-4 text-[color:var(--text-h)] flex flex-col">
          <div className="flex items-center justify-center mb-4 lg:justify-between">
            <h3
              className={classNames(
                "font-bold text-[12px] px-5 py-2 rounded-3xl lg:text-xl  lg:px-0 lg:py-0 lg:rounded-none lg:bg-transparent",
                rarityClasses[card.stats.rarity],
              )}
            >
              {card.title}
            </h3>
            <div className="hidden lg:flex items-center gap-2 ">
              <button onClick={() => onToggleFavorite(card.id)}>
                <Star
                  className={classNames(
                    "text-yellow-500 cursor-pointer lg:size-6",
                    {
                      "fill-yellow-500": card.isFavorite,
                    },
                  )}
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

          <p className="mb-4 text-[12px] text-[color:var(--text)]">
            {card.description}
          </p>

          <StatBar
            power={card.stats.power}
            defense={card.stats.defense}
            speed={card.stats.speed}
          />

          <div className="flex items-center justify-between lg:justify-end gap-4">
            <button onClick={() => onToggleFavorite(card.id)}>
              <Star
                className={classNames(
                  "text-yellow-500 cursor-pointer lg:hidden ",
                  {
                    "fill-yellow-500": card.isFavorite,
                  },
                )}
              />
            </button>
            <button
              onClick={() => onDelete(card.id)}
              className="w-fit p-2 lg:w-full lg:py-2 rounded-lg bg-red-500 text-white font-bold hover:bg-red-600 cursor-pointer transition-colors flex items-center justify-center gap-2 mt-auto"
            >
              <Trash2 size={20} />
              <span className="hidden lg:block">Delete Card</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
