import React, { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";
import { IoSunny, IoMoon } from "react-icons/io5";

const ToggleButton = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button onClick={toggleTheme} className="cursor-pointer">
      {theme === "light" ? (
        <IoSunny className="text-3xl text-primary-100" />
      ) : (
        <IoMoon className="text-3xl text-primary-100" />
      )}
    </button>
  );
};

export default ToggleButton;
