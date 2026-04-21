import React from "react";
import ToggleButton from "../ui/toggle-button";

function Header() {
  return (
    <header className="flex lg:hidden h-[80px] w-screen bg-[#373B53] dark:bg-primary-300 items-center justify-between">
      <img src="/logo.png" alt="Invoice App Logo" className="h-full w-auto" />
      <div className="h-full flex items-center justify-end">
        <div className="flex items-center justify-center px-6">
          <ToggleButton />
        </div>
        <div className="border-l border-[#494E6E] h-full px-6 flex items-center justify-center">
          <img
            src="/profile.png"
            alt="User Profile"
            className="w-[40px] h-[40px] rounded-full cursor-pointer"
          />
        </div>
      </div>
    </header>
  );
}

export default Header;
