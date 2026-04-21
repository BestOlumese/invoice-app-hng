import React, { useState, useMemo } from "react";
import { FiPlus } from "react-icons/fi";
import { useNavigate } from "react-router";

import StatusFilter from "../components/ui/status-filter";
import InvoiceCard from "../components/invoice/InvoiceCard";
import InvoiceEmptyState from "../components/invoice/InvoiceEmptyState";
import { useInvoiceStore } from "../store/useInvoiceStore";

function Home() {
  const navigate = useNavigate();
  const invoices = useInvoiceStore((state) => state.invoices);
  const [filterStatuses, setFilterStatuses] = useState([]);

  const filteredInvoices = useMemo(() => {
    if (filterStatuses.length === 0) return invoices;
    return invoices.filter((invoice) =>
      filterStatuses.includes(invoice.status)
    );
  }, [filterStatuses, invoices]);

  return (
    <div>
      <div className="flex justify-between items-center mb-8 lg:mb-16">
        <div>
          <h1 className="text-[24px] md:text-[36px] font-bold text-secondary-400 dark:text-white tracking-tight">
            Invoices
          </h1>
          <p className="text-[13px] font-medium text-secondary-200 dark:text-secondary-100">
            {filteredInvoices.length > 0 ? (
              <>
                <span className="hidden md:inline">There are </span>
                {filteredInvoices.length}
                <span className="hidden md:inline"> total</span> invoices
              </>
            ) : (
              "No invoices"
            )}
          </p>
        </div>

        <div className="flex items-center gap-4 md:gap-10">
          <StatusFilter onFilterChange={setFilterStatuses} />
          
          <button 
            onClick={() => navigate("/new-invoice")}
            className="group bg-primary-100 hover:bg-primary-200 transition-colors p-2 pr-4 md:pr-6 rounded-full cursor-pointer flex items-center gap-2 md:gap-4 font-bold text-white shadow-md shadow-primary-100/10"
          >
            <div className="bg-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
              <FiPlus className="text-primary-100 group-hover:text-primary-200 stroke-[4px]" />
            </div>
            <span className="text-[15px] tracking-tight">
              New <span className="hidden md:inline">Invoice</span>
            </span>
          </button>
        </div>
      </div>

      {filteredInvoices.length > 0 ? (
        <div className="flex flex-col gap-4">
          {filteredInvoices.map((invoice) => (
            <InvoiceCard key={invoice.id} invoice={invoice} />
          ))}
        </div>
      ) : (
        <InvoiceEmptyState />
      )}
    </div>
  );
}

export default Home;
