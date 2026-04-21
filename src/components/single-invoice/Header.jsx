import React from "react";
import { FiChevronLeft } from "react-icons/fi";
import { Link } from "react-router";

const SingleInvoiceHeader = ({ status, onEdit, onDelete, onMarkAsPaid }) => {
  const statusStyles = {
    paid: {
      bg: "bg-status-paid/10",
      text: "text-status-paid-text dark:text-status-paid",
      dot: "bg-status-paid",
    },
    pending: {
      bg: "bg-status-pending/10",
      text: "text-status-pending-text dark:text-status-pending",
      dot: "bg-status-pending",
    },
    draft: {
      bg: "bg-status-draft/10 dark:bg-secondary-100/10",
      text: "text-status-draft-text dark:text-secondary-100",
      dot: "bg-status-draft dark:bg-secondary-100",
    },
  };

  const currentStatus =
    statusStyles[status?.toLowerCase()] || statusStyles.draft;

  return (
    <div>
      {/* Go Back */}
      <Link to="/" className="inline-flex items-center gap-6 mb-8 group">
        <FiChevronLeft className="text-primary-100" />
        <span className="font-bold text-[15px] text-secondary-400 dark:text-white group-hover:text-secondary-200 transition-colors">
          Go back
        </span>
      </Link>

      {/* Status / Actions Bar */}
      <div className="bg-white dark:bg-primary-300 rounded-lg shadow-sm px-8 py-5 flex items-center justify-between mb-6">
        {/* Left: Status */}
        <div className="flex items-center gap-5 w-full md:w-auto justify-between md:justify-start">
          <span className="text-secondary-200 dark:text-secondary-100 text-[13px]">
            Status
          </span>
          <div
            className={`flex items-center justify-center gap-2 w-[104px] h-[40px] rounded-md ${currentStatus.bg} ${currentStatus.text}`}
          >
            <div className={`w-2 h-2 rounded-full ${currentStatus.dot}`} />
            <span className="font-bold text-[13px] capitalize">{status}</span>
          </div>
        </div>

        {/* Right: Action Buttons (desktop only) */}
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={onEdit}
            className="bg-[#F9FAFE] hover:bg-secondary-100 dark:bg-primary-400 dark:hover:bg-[#1E2139] transition-colors h-12 px-6 rounded-full font-bold text-secondary-300 dark:text-secondary-100 text-[15px] cursor-pointer"
          >
            Edit
          </button>
          <button
            onClick={onDelete}
            className="bg-accent-100 hover:bg-accent-200 transition-colors h-12 px-6 rounded-full font-bold text-white text-[15px] cursor-pointer"
          >
            Delete
          </button>
          {status?.toLowerCase() !== "paid" && (
            <button
              onClick={onMarkAsPaid}
              className="bg-primary-100 hover:bg-primary-200 transition-colors h-12 px-6 rounded-full font-bold text-white text-[15px] cursor-pointer"
            >
              Mark as Paid
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SingleInvoiceHeader;
