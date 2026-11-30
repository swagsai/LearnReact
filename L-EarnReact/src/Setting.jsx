import { useContext } from "react";
import { ThemeContext } from "./Context/ThemeContext";


function Settings() {
  const theme = useContext(ThemeContext);

  return (
    <div className="rounded-xl border border-gray-400 p-6">
      <h2 className="text-2xl font-bold">Settings Page</h2>
      <p className="mt-2">Current Theme: {theme}</p>
    </div>
  );
}

export default Settings;