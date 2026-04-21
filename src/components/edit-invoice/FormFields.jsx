import React from "react";
import { FiChevronDown } from "react-icons/fi";

export const FormInput = ({ label, error, className = "", id, ...props }) => {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-") || "input-" + Math.random().toString(36).substr(2, 5);
  
  return (
    <div className={`flex flex-col gap-2 w-full ${className}`}>
      <div className="flex justify-between items-center">
        <label
          htmlFor={inputId}
          className={`text-[13px] font-medium transition-colors cursor-pointer ${
            error
              ? "text-accent-100"
              : "text-secondary-300 dark:text-secondary-100"
          }`}
        >
          {label}
        </label>
        {error && (
          <span className="text-accent-100 text-[10px] font-bold">
            can't be empty
          </span>
        )}
      </div>
      <input
        id={inputId}
        {...props}
        className={`w-full h-12 px-5 rounded-[4px] border text-[15px] font-bold outline-none transition-all
          ${
            error
              ? "border-accent-100"
              : "border-secondary-100 dark:border-primary-400"
          }
          bg-white dark:bg-primary-300 text-secondary-400 dark:text-white
          focus:border-primary-100 dark:focus:border-primary-100 hover:border-primary-100
        `}
      />
    </div>
  );
};

export const FormSelect = ({ label, options, className = "", id, ...props }) => {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, "-") || "select-" + Math.random().toString(36).substr(2, 5);

  return (
    <div className={`flex flex-col gap-2 w-full ${className}`}>
      <label 
        htmlFor={selectId}
        className="text-[13px] font-medium text-secondary-300 dark:text-secondary-100 cursor-pointer"
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={selectId}
          {...props}
          className="w-full h-12 px-5 pr-10 rounded-[4px] border border-secondary-100 dark:border-primary-400 text-[15px] font-bold outline-none transition-all bg-white dark:bg-primary-300 text-secondary-400 dark:text-white focus:border-primary-100 hover:border-primary-100 appearance-none cursor-pointer"
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-primary-100 pointer-events-none" />
      </div>
    </div>
  );
};
