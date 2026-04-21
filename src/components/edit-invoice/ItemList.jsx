import React from "react";
import { FiTrash2 } from "react-icons/fi";
import { FormInput } from "./FormFields";

const ItemList = ({
  items = [],
  onAddItem,
  onDeleteItem,
  onUpdateItem,
  errors = {},
}) => {
  return (
    <div className="mt-8">
      <h3 className="text-[18px] font-bold text-[#777F98] mb-4">Item List</h3>

      {/* Desktop header */}
      <div className="hidden md:grid md:grid-cols-[1fr_60px_100px_100px_40px] gap-4 mb-4">
        <span className="text-[13px] text-secondary-300 dark:text-secondary-100">
          Item Name
        </span>
        <span className="text-[13px] text-secondary-300 dark:text-secondary-100">
          Qty.
        </span>
        <span className="text-[13px] text-secondary-300 dark:text-secondary-100">
          Price
        </span>
        <span className="text-[13px] text-secondary-300 dark:text-secondary-100">
          Total
        </span>
        <span></span>
      </div>

      <div className="flex flex-col gap-6 md:gap-4 mb-4">
        {items.map((item, index) => {
          const rowError = errors[`items.${index}`];
          return (
            <div
              key={index}
              className="grid grid-cols-[1fr] md:grid-cols-[1fr_60px_100px_100px_40px] gap-4 items-end"
            >
              {/* Item Name */}
              <div className="flex flex-col gap-2">
                <label className="md:hidden text-[13px] font-bold text-secondary-300 dark:text-secondary-100">
                  Item Name
                </label>
                <input
                  value={item.name}
                  onChange={(e) => onUpdateItem(index, "name", e.target.value)}
                  className={`w-full h-12 px-4 rounded-md border bg-white dark:bg-primary-300 text-[15px] font-bold text-secondary-400 dark:text-white outline-none focus:border-primary-100 hover:border-primary-100 transition-all ${
                    rowError && !item.name
                      ? "border-accent-100"
                      : "border-secondary-100 dark:border-primary-400"
                  }`}
                />
              </div>

              {/* Mobile: Qty + Price + Total + Delete in a row */}
              <div className="md:hidden grid grid-cols-[60px_1fr_1fr_40px] gap-4 items-end">
                <div className="flex flex-col gap-2">
                  <label className="text-[13px] font-bold text-secondary-300 dark:text-secondary-100">
                    Qty.
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={item.quantity}
                    onChange={(e) =>
                      onUpdateItem(index, "quantity", Number(e.target.value))
                    }
                    className={`w-full h-12 px-2 rounded-md border bg-white dark:bg-primary-300 text-[15px] font-bold text-secondary-400 dark:text-white outline-none focus:border-primary-100 text-center transition-all ${
                      rowError && !item.quantity
                        ? "border-accent-100"
                        : "border-secondary-100 dark:border-primary-400"
                    }`}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[13px] font-bold text-secondary-300 dark:text-secondary-100">
                    Price
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={item.price}
                    onChange={(e) =>
                      onUpdateItem(index, "price", Number(e.target.value))
                    }
                    className={`w-full h-12 px-2 rounded-md border bg-white dark:bg-primary-300 text-[15px] font-bold text-secondary-400 dark:text-white outline-none focus:border-primary-100 transition-all ${
                      rowError && !item.price
                        ? "border-accent-100"
                        : "border-secondary-100 dark:border-primary-400"
                    }`}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[13px] font-bold text-secondary-300 dark:text-secondary-100">
                    Total
                  </label>
                  <div className="h-12 flex items-center font-bold text-secondary-300 dark:text-secondary-100 text-[15px]">
                    {(item.quantity * item.price).toFixed(2)}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteItem(index)}
                  className="h-12 flex items-center justify-center text-secondary-300 hover:text-accent-100 transition-colors cursor-pointer"
                >
                  <FiTrash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Desktop: Qty */}
              <input
                type="number"
                min="0"
                value={item.quantity}
                onChange={(e) =>
                  onUpdateItem(index, "quantity", Number(e.target.value))
                }
                className={`hidden md:block w-full h-12 px-2 rounded-md border bg-white dark:bg-primary-300 text-[15px] font-bold text-secondary-400 dark:text-white outline-none focus:border-primary-100 text-center transition-all ${
                  rowError && !item.quantity
                    ? "border-accent-100"
                    : "border-secondary-100 dark:border-primary-400"
                }`}
              />

              {/* Desktop: Price */}
              <input
                type="number"
                min="0"
                step="0.01"
                value={item.price}
                onChange={(e) =>
                  onUpdateItem(index, "price", Number(e.target.value))
                }
                className={`hidden md:block w-full h-12 px-2 rounded-md border bg-white dark:bg-primary-300 text-[15px] font-bold text-secondary-400 dark:text-white outline-none focus:border-primary-100 transition-all ${
                  rowError && !item.price
                    ? "border-accent-100"
                    : "border-secondary-100 dark:border-primary-400"
                }`}
              />

              {/* Desktop: Total */}
              <div className="hidden md:flex h-12 items-center font-bold text-secondary-300 dark:text-secondary-100 text-[15px]">
                {(item.quantity * item.price).toFixed(2)}
              </div>

              {/* Desktop: Delete */}
              <button
                type="button"
                onClick={() => onDeleteItem(index)}
                className="hidden md:flex h-12 items-center justify-center text-secondary-300 hover:text-accent-100 transition-colors cursor-pointer"
              >
                <FiTrash2 className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onAddItem}
        className="w-full mt-4 bg-[#F9FAFE] hover:bg-secondary-100 dark:bg-primary-400 dark:hover:bg-[#1E2139] transition-colors h-12 rounded-full font-bold text-secondary-300 dark:text-secondary-100 text-[15px] cursor-pointer"
      >
        + Add New Item
      </button>
    </div>
  );
};

export default ItemList;
