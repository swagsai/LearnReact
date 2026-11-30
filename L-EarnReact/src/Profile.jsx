import { useContext } from "react";
import { ThemeContext } from "./Context/ThemeContext";

function Profile() {
  const theme = useContext(ThemeContext);

  return (
    <div className="rounded-xl border border-gray-400 p-6">
      <h2 className="text-2xl font-bold">Profile Page</h2>
      <p className="mt-2">Current Theme: {theme}</p>
    </div>
  );
}

export default Profile;