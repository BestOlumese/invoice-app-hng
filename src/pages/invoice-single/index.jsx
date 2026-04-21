import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { useInvoiceStore } from "../../store/useInvoiceStore";
import SingleInvoiceHeader from "../../components/single-invoice/Header";
import SingleInvoiceDetails from "../../components/single-invoice/Details";
import DeleteModal from "../../components/single-invoice/DeleteModal";

const InvoiceSingle = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  // Using a selector ensures the component re-renders when this specific invoice changes
  const invoice = useInvoiceStore((state) => 
    state.invoices.find((inv) => inv.id === id)
  );
  const deleteInvoice = useInvoiceStore((state) => state.deleteInvoice);
  const markAsPaid = useInvoiceStore((state) => state.markAsPaid);

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    if (!invoice) {
      navigate("/");
    }
  }, [invoice, navigate]);

  const handleEdit = () => {
    navigate(`/edit-invoice/${id}`);
  };

  const handleDeleteTrigger = () => {
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    deleteInvoice(id);
    navigate("/");
  };

  const handleMarkAsPaid = () => {
    markAsPaid(id);
  };

  if (!invoice) return null;

  return (
    <div className="max-w-[730px] mx-auto pb-24 md:pb-16">
      <SingleInvoiceHeader
        status={invoice.status}
        onEdit={handleEdit}
        onDelete={handleDeleteTrigger}
        onMarkAsPaid={handleMarkAsPaid}
      />
      <SingleInvoiceDetails invoice={invoice} />

      {/* Mobile Action Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-primary-300 p-4 flex items-center justify-center gap-2 shadow-[0_-10px_20px_rgba(0,0,0,0.1)]">
        <button
          onClick={handleEdit}
          className="flex-1 bg-[#F9FAFE] hover:bg-secondary-100 dark:bg-primary-400 dark:hover:bg-[#1E2139] transition-colors h-12 rounded-full font-bold text-secondary-300 dark:text-secondary-100 text-[15px] cursor-pointer"
        >
          Edit
        </button>
        <button
          onClick={handleDeleteTrigger}
          className="flex-1 bg-accent-100 hover:bg-accent-200 transition-colors h-12 rounded-full font-bold text-white text-[15px] cursor-pointer"
        >
          Delete
        </button>
        {invoice.status?.toLowerCase() !== "paid" && (
          <button
            onClick={handleMarkAsPaid}
            className="flex-1 bg-primary-100 hover:bg-primary-200 transition-colors h-12 rounded-full font-bold text-white text-[15px] cursor-pointer whitespace-nowrap"
          >
            Mark as Paid
          </button>
        )}
      </div>

      <DeleteModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onDelete={handleConfirmDelete}
        invoiceId={id}
      />
    </div>
  );
};

export default InvoiceSingle;
