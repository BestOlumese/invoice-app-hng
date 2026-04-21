import React from "react";
import ToggleButton from "../ui/toggle-button";

function Sidebar() {
  return (
    <aside 
      aria-label="Sidebar Navigation"
      className="hidden lg:flex fixed top-0 left-0 bottom-0 h-screen w-[103px] bg-[#373B53] dark:bg-primary-300 rounded-r-[20px] flex-col items-center justify-between z-[60]"
    >
      <img src="/logo.png" alt="Invoice App Logo" className="w-full h-auto" />
      <div className="w-full">
        <div className="flex items-center justify-center py-6">
          <ToggleButton />
        </div>
        <div className="border-t border-[#494E6E] w-full p-4 py-6 flex items-center justify-center">
          <img 
            src="/profile.png" 
            alt="User Profile" 
            className="w-[40px] h-[40px] rounded-full cursor-pointer" 
          />
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
