import { useState } from "react";
import { Link, Routes, Route, useLocation } from "react-router-dom";

import { ThemeContext } from "./Context/ThemeContext";

import Navbar from "./Navbar";
import Profile from "./Profile";
import Settings from "./Setting";
function App() {
  const [theme, setTheme] = useState("light");
  const location = useLocation();

  const toggleTheme = () => {
    setTheme((prevTheme) =>
      prevTheme === "light" ? "dark" : "light"
    );
  };

  return (
    <ThemeContext.Provider value={theme}>
      
      <div
        className={`min-h-screen p-8 ${
          theme === "dark"
            ? "bg-gray-900 text-white"
            : "bg-gray-100 text-gray-900"
        }`}
      >
          {location.pathname === "/" && (
        <h1 className="mb-6 text-3xl font-bold">
          useContext Practice
        </h1>
 )}
        <div className="mb-8 flex gap-4">
          <Link to="/" className="font-semibold">Navbar</Link>
          <Link to="/profile" className="font-semibold">Profile</Link>
          <Link to="/settings" className="font-semibold">Settings</Link>
        </div>

        <button
          onClick={toggleTheme}
          className="mb-8 rounded-lg bg-blue-600 px-5 py-2 text-white"
        >
          Switch to {theme === "light" ? "Dark" : "Light"} Mode
        </button>

        <Routes>
          <Route path="/" element={<Navbar />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </ThemeContext.Provider>
  );
}

export default App;