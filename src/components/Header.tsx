import { Moon, Star, Volume2, VolumeX } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

interface HeaderProps {
  totalCards: number;
  favoriteCards: number;
  isSoundOn: boolean;
  toggleSound: () => void;
}

export function Header({
  totalCards,
  favoriteCards,
  isSoundOn,
  toggleSound,
}: HeaderProps) {
  return (
    <header className="w-full flex justify-center border-b-2 border-[color:var(--border)] mb-4">
      <div className="container flex items-center justify-between">
        <div className="flex flex-col items-start">
          <h3 className="w-fit text-3xl font-bold py-4 text-[color:var(--text-h)]">
            Card Collection
          </h3>
          <p className="text-[color:var(--text)]">Hover a card to flip it</p>
        </div>
        <div className="flex gap-6 items-center">
          <div className="w-fit h-12 p-4 bg-[#733E0A4D] border-2 border-[#D08700] rounded-2xl text-white font-bold flex items-center gap-2">
            <Star className="fill-yellow-400 text-yellow-400" />
            {favoriteCards}/{totalCards}
          </div>
          <button
            onClick={toggleSound}
            className="border border-[color:var(--border)] bg-[var(--code-bg)] text-[color:var(--text-h)] p-4 rounded-full hover:bg-[var(--accent-bg)] cursor-pointer"
          >
            {isSoundOn ? <Volume2 /> : <VolumeX />}
          </button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
