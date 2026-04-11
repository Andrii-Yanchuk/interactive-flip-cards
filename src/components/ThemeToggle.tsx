import classNames from "classnames";
import { Moon, Sun } from "lucide-react";

export interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
}

export function ThemeToggle({ isDark, onToggle }: ThemeToggleProps) {
  return (
    <button
      onClick={onToggle}
      className={classNames(
        "bg-blue-500 text-white p-4 rounded-full hover:bg-blue-600 cursor-pointer",
        {
          "bg-yellow-500 hover:bg-yellow-600": isDark,
        },
      )}
    >
      {isDark ? <Sun /> : <Moon />}
    </button>
  );
}
