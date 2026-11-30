import { useContext } from "react";
import { ThemeContext } from "./Context/ThemeContext";

function Navbar() {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className={`rounded-xl border p-6 ${
        theme === "dark"
          ? "border-gray-600 bg-gray-800 text-white"
          : "border-gray-400 bg-white text-gray-900"
      }`}
    >
      <h2 className="text-2xl font-bold">Navbar Page</h2>

      <p className="mt-2">
        Current Theme: {theme}
      </p>
    </div>
  );
}

export default Navbar;