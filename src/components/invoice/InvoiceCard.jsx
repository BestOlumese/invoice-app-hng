import React from "react";
import { FiChevronRight } from "react-icons/fi";
import { Link } from "react-router";

const InvoiceCard = ({ invoice }) => {
  const { id, paymentDue, clientName, total, status } = invoice;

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

  const currentStatus = statusStyles[status.toLowerCase()] || statusStyles.draft;

  // Format currency
  const formattedTotal = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
  }).format(total);

  return (
    <Link to={`/invoice/${id}`} className="block group">
      <div className="bg-white dark:bg-primary-300 rounded-lg p-6 mb-4 border border-transparent group-hover:border-primary-100 transition-all shadow-[0_10px_10px_-10px_rgba(72,84,159,0.1)]">
        {/* Desktop Layout */}
        <div className="hidden md:flex items-center">
          <div className="flex-1 flex items-center gap-6 lg:gap-12">
            <span className="font-bold text-secondary-400 dark:text-white uppercase text-[15px] w-20">
              <span className="text-secondary-200">#</span>
              {id}
            </span>
            <span className="text-secondary-200 dark:text-secondary-100 text-[13px] w-28">
              Due {paymentDue}
            </span>
            <span className="text-[13px] text-secondary-300 dark:text-white flex-1 truncate">
              {clientName}
            </span>
          </div>

          <div className="flex items-center gap-8 lg:gap-12">
            <span className="font-bold text-[16px] text-secondary-400 dark:text-white min-w-[80px] text-right">
              {formattedTotal}
            </span>

            <div
              className={`flex items-center justify-center gap-2 w-[104px] h-[40px] rounded-md ${currentStatus.bg} ${currentStatus.text}`}
            >
              <div className={`w-2 h-2 rounded-full ${currentStatus.dot}`} />
              <span className="font-bold text-[12px] capitalize">{status}</span>
            </div>

            <FiChevronRight className="text-primary-100 h-4 w-4" />
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden flex flex-col gap-6">
          <div className="flex justify-between items-center">
            <span className="font-bold text-secondary-400 dark:text-white uppercase text-[15px]">
              <span className="text-secondary-200">#</span>
              {id}
            </span>
            <span className="text-[13px] text-secondary-300 dark:text-white">
              {clientName}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex flex-col gap-2">
              <span className="text-secondary-200 dark:text-secondary-100 text-[13px]">
                Due {paymentDue}
              </span>
              <span className="font-bold text-[16px] text-secondary-400 dark:text-white">
                {formattedTotal}
              </span>
            </div>

            <div
              className={`flex items-center justify-center gap-2 w-[104px] h-[40px] rounded-md ${currentStatus.bg} ${currentStatus.text}`}
            >
              <div className={`w-2 h-2 rounded-full ${currentStatus.dot}`} />
              <span className="font-bold text-[12px] capitalize">{status}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default InvoiceCard;
