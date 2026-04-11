import classNames from "classnames";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;

    const shouldBeDark = savedTheme === "dark" || (!savedTheme && prefersDark);

    setIsDark(shouldBeDark);
    document.documentElement.classList.toggle("dark", shouldBeDark);
  }, []);

  const toggleTheme = () => {
    const newIsDark = !isDark;

    setIsDark(newIsDark);
    document.documentElement.classList.toggle("dark", newIsDark);

    localStorage.setItem("theme", newIsDark ? "dark" : "light");
  };

  return (
    <button
      onClick={toggleTheme}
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
