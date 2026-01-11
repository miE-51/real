
import { useTheme } from "../context/ThemeContext";

export default function DarkToggle() {
  const { dark, setDark } = useTheme();
  return (
    <button onClick={() => setDark(!dark)} className="border px-2 py-1 rounded">
      {dark ? "Light" : "Dark"}
    </button>
  );
}
