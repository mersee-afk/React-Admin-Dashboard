import { useState } from "react";

function DarkModeToggle() {

  const [dark, setDark] = useState(false);

  const toggleTheme = () => {
    setDark(!dark);
    document.body.classList.toggle("dark");
  };

  return (
    <button onClick={toggleTheme}>
      Toggle Dark Mode
    </button>
  );
}

export default DarkModeToggle;