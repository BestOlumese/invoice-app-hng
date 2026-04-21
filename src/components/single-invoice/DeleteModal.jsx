import React, { useEffect, useRef } from "react";

const DeleteModal = ({ isOpen, onClose, onDelete, invoiceId }) => {
  const deleteBtnRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      // Accessibility: Focus the delete button (primary action) when modal opens
      setTimeout(() => deleteBtnRef.current?.focus(), 50);
    }

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50" 
        onClick={onClose}
      />
      
      {/* Modal Card */}
      <div 
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby="modal-desc"
        className="relative z-10 w-full max-w-[480px] bg-white dark:bg-primary-300 rounded-lg p-8 md:p-12 shadow-xl"
      >
        <h2 id="modal-title" className="text-[24px] font-bold text-secondary-400 dark:text-white mb-3">
          Confirm Deletion
        </h2>
        
        <p id="modal-desc" className="text-[13px] text-secondary-300 dark:text-secondary-100 leading-[22px] mb-4 md:mb-6">
          Are you sure you want to delete invoice #{invoiceId}? This action cannot be
          undone.
        </p>
        
        <div className="flex justify-end gap-2 md:gap-4">
          <button
            onClick={onClose}
            className="bg-[#F9FAFE] hover:bg-secondary-100 dark:bg-primary-400 dark:hover:bg-[#1E2139] transition-colors h-12 px-6 rounded-full font-bold text-secondary-300 dark:text-secondary-100 text-[15px] cursor-pointer"
          >
            Cancel
          </button>
          <button
            ref={deleteBtnRef}
            onClick={onDelete}
            className="bg-accent-100 hover:bg-accent-200 transition-colors h-12 px-6 rounded-full font-bold text-white text-[15px] cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
