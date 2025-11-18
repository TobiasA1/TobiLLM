import { useAppContext } from "@/context/AllContext";
import { Moon, Sun } from "lucide-react";

export default function Switch() {
  const { theme, setTheme } = useAppContext();
  return (
    <div className="flex flex-wrap items-center justify-center gap-12">
      <label className="relative inline-flex items-center cursor-pointer text-gray-900 gap-3">
        <input
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          type="checkbox"
          className="sr-only peer"
          checked={theme === "dark"}
        />
        <div className="w-16 h-8 bg-black/70 rounded-full peer peer-checked:bg-slate-300 transition-colors duration-200"></div>
        <span className="dot absolute left-1 top-1 w-6 h-6 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-8"></span>

        {/* SUN AND MOON TOGGLE */}
        <span className="dot text-muted absolute right-1 top-1 w-6 h-6 rounded-full transition-transform duration-200 ease-in-out peer-checked:-translate-x-8">
          {theme === "dark" ? <Sun /> : <Moon />}
        </span>
      </label>
    </div>
  );
}