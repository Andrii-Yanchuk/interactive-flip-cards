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
import { useEffect } from "react";
import { useCardMeta } from "../hooks/useCardMeta";
import { useCardSound } from "../hooks/useCardSound";
import { useCardFlip } from "../hooks/useCardFlip";
import { CardBack } from "./CardBack";
import { CardFront } from "./CardFront";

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
  const { categoryLabel, CategoryIcon, categoryClassName, rarityClassName } =
    useCardMeta(card);

  const { onMouseEnter: onSoundMouseEnter, onMouseLeave: onSoundMouseLeave } =
    useCardSound({
      isSoundOn,
      hoverSoundUrl: cardSfx,
      leaveSoundUrl: wehSfx,
    });

  const { isFlipped, flip, unflip } = useCardFlip();

  useEffect(() => {
    if (isDragging) {
      unflip();
    }
  }, [isDragging, unflip]);

  const handleMouseEnter = () => {
    onSoundMouseEnter();
    if (!isDragging) {
      flip();
    }
  };

  const handleMouseLeave = () => {
    onSoundMouseLeave();
    unflip();
  };

  const rarityLabel = (card.stats.rarity[0].toUpperCase() +
    card.stats.rarity.slice(1)) as "Common" | "Rare" | "Epic" | "Legendary";

  return (
    <div
      className="group w-54 h-80 lg:w-110 lg:h-80 xl:w-80 perspective"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      draggable
      onDragStart={(e) => handleDragStart(e, index)}
      onDragOver={(e) => handleDragOver(e, index)}
      onDragEnd={handleDragEnd}
    >
      <div
        className={classNames(
          "relative w-full h-full transition-transform duration-500 transform-style preserve-3d cursor-grab",
          isFlipped && "rotate-y-180",
        )}
      >
        <CardFront
          title={card.title}
          imageUrl={card.imageUrl}
          categoryLabel={categoryLabel}
          CategoryIcon={CategoryIcon}
          categoryClassName={categoryClassName}
          isFavorite={card.isFavorite === true}
          onToggleFavorite={() => onToggleFavorite(card.id)}
        />

        <CardBack
          title={card.title}
          description={card.description}
          rarity={rarityLabel}
          rarityClassName={rarityClassName}
          isFavorite={card.isFavorite === true}
          onToggleFavorite={() => onToggleFavorite(card.id)}
          onDelete={() => onDelete(card.id)}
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
