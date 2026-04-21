import React, { useState, useEffect, useRef } from "react";
import { FiChevronDown, FiChevronUp, FiCheck } from "react-icons/fi";

const StatusFilter = ({ onFilterChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState([]);
  const dropdownRef = useRef(null);

  const statuses = ["Draft", "Pending", "Paid"];

  const toggleStatus = (status) => {
    const newSelected = selected.includes(status)
      ? selected.filter((s) => s !== status)
      : [...selected, status];
    
    setSelected(newSelected);
    if (onFilterChange) onFilterChange(newSelected);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 cursor-pointer group py-2"
      >
        <span className="font-bold text-secondary-400 dark:text-white text-[15px] tracking-tight">
          Filter <span className="hidden md:inline">by status</span>
        </span>
        <div className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}>
          <FiChevronDown className="text-primary-100 w-4 h-4 stroke-[3px]" />
        </div>
      </button>

      {isOpen && (
        <div className="absolute top-12 left-1/2 -translate-x-1/2 md:left-auto md:right-0 md:translate-x-0 w-[192px] bg-white dark:bg-primary-400 shadow-[0_10px_20px_rgba(72,84,159,0.25)] dark:shadow-none rounded-lg p-6 flex flex-col gap-4 z-50 animate-in fade-in zoom-in duration-200">
          {statuses.map((status) => (
            <label
              key={status}
              className="flex items-center gap-4 cursor-pointer group"
            >
              <div className="relative">
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={selected.includes(status)}
                  onChange={() => toggleStatus(status)}
                />
                <div className={`w-4 h-4 rounded-sm border-2 border-transparent transition-all flex items-center justify-center ${
                  selected.includes(status) 
                    ? "bg-primary-100" 
                    : "bg-secondary-100 dark:bg-primary-300"
                } group-hover:border-primary-100`}>
                  <FiCheck className={`text-white text-[10px] transition-transform duration-200 ${
                    selected.includes(status) ? "scale-100" : "scale-0"
                  }`} />
                </div>
              </div>
              <span className="font-bold text-secondary-400 dark:text-white text-[15px] group-hover:text-primary-100 transition-colors">
                {status}
              </span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
};

export default StatusFilter;
