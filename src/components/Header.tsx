import { Moon, Star } from "lucide-react";

interface HeaderProps {
  totalCards: number;
  favoriteCards: number;
}

export function Header({ totalCards, favoriteCards }: HeaderProps) {
  return (
    <header className="w-full flex justify-center border-b-2 border-gray-500 mb-4">
      <div className="container flex items-center justify-between">
        <div className="flex flex-col items-start">
          <h3 className="w-fit text-3xl text-white font-bold py-4 ">
            Card Collection
          </h3>
          <p>Hover a card to flip it</p>
        </div>
        <div className="flex gap-6 items-center">
          <div className="w-fit h-12 p-4 bg-[#733E0A4D] border-2 border-[#D08700] rounded-2xl text-white font-bold flex items-center gap-2">
            <Star className="fill-yellow-400 text-yellow-400" />
            {favoriteCards}/{totalCards}
          </div>
          <button className="bg-blue-500 text-white p-4 rounded-full hover:bg-blue-600 cursor-pointer">
            <Moon />
          </button>
        </div>
      </div>
    </header>
  );
}
