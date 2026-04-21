import React from "react";

const SingleInvoiceDetails = ({ invoice }) => {
  if (!invoice) return null;

  const {
    id,
    description,
    createdAt,
    paymentDue,
    clientName,
    clientEmail,
    senderAddress,
    clientAddress,
    items,
    total,
  } = invoice;

  const formattedTotal = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
  }).format(total);

  // Format the raw date to a readable string
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="bg-white dark:bg-primary-300 rounded-lg shadow-sm p-6 md:p-12">
      {/* ===== Top: ID + Sender Address ===== */}
      <div className="flex flex-col md:flex-row md:justify-between mb-8 md:mb-[21px]">
        <div className="mb-8 md:mb-0">
          <h2 className="text-[16px] font-bold text-secondary-400 dark:text-white uppercase mb-1">
            <span className="text-secondary-300">#</span>
            {id}
          </h2>
          <p className="text-[13px] text-secondary-300 dark:text-secondary-100">
            {description}
          </p>
        </div>
        <div className="text-[13px] text-secondary-300 dark:text-secondary-100 md:text-right leading-[18px] space-y-[2px]">
          <p>{senderAddress?.street}</p>
          <p>{senderAddress?.city}</p>
          <p>{senderAddress?.postCode}</p>
          <p>{senderAddress?.country}</p>
        </div>
      </div>

      {/* ===== Middle: Dates / BillTo / SentTo ===== */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-y-8 mb-12">
        {/* Col 1: Dates */}
        <div className="flex flex-col justify-between">
          <div className="mb-8">
            <p className="text-[13px] text-secondary-300 dark:text-secondary-100 mb-3">
              Invoice Date
            </p>
            <p className="text-[15px] font-bold text-secondary-400 dark:text-white">
              {formatDate(createdAt)}
            </p>
          </div>
          <div>
            <p className="text-[13px] text-secondary-300 dark:text-secondary-100 mb-3">
              Payment Due
            </p>
            <p className="text-[15px] font-bold text-secondary-400 dark:text-white">
              {paymentDue}
            </p>
          </div>
        </div>

        {/* Col 2: Bill To */}
        <div>
          <p className="text-[13px] text-secondary-300 dark:text-secondary-100 mb-3">
            Bill To
          </p>
          <p className="text-[15px] font-bold text-secondary-400 dark:text-white mb-2">
            {clientName}
          </p>
          <div className="text-[13px] text-secondary-300 dark:text-secondary-100 leading-[18px] space-y-[2px]">
            <p>{clientAddress?.street}</p>
            <p>{clientAddress?.city}</p>
            <p>{clientAddress?.postCode}</p>
            <p>{clientAddress?.country}</p>
          </div>
        </div>

        {/* Col 3: Sent to */}
        <div className="col-span-2 md:col-span-1 mt-8 md:mt-0">
          <p className="text-[13px] text-secondary-300 dark:text-secondary-100 mb-3">
            Sent to
          </p>
          <p className="text-[15px] font-bold text-secondary-400 dark:text-white break-all">
            {clientEmail}
          </p>
        </div>
      </div>

      {/* ===== Items Table ===== */}
      <div className="rounded-lg overflow-hidden">
        {/* Table body */}
        <div className="bg-[#F9FAFE] dark:bg-primary-400 p-6 md:px-8 md:py-8">
          {/* Desktop header row */}
          <div className="hidden md:grid md:grid-cols-[1fr_60px_100px_100px] gap-4 text-[13px] text-secondary-300 dark:text-secondary-100 mb-8">
            <span>Item Name</span>
            <span className="text-center">QTY.</span>
            <span className="text-right">Price</span>
            <span className="text-right">Total</span>
          </div>

          {/* Rows */}
          <div className="flex flex-col gap-8 md:gap-8">
            {items?.map((item, index) => (
              <div
                key={index}
                className="md:grid md:grid-cols-[1fr_60px_100px_100px] gap-4 items-center"
              >
                {/* Name (always visible) */}
                <p className="font-bold text-[15px] text-secondary-400 dark:text-white mb-2 md:mb-0">
                  {item.name}
                </p>

                {/* Mobile: qty x price */}
                <p className="md:hidden text-[15px] font-bold text-secondary-300 dark:text-secondary-100 mb-2">
                  {item.quantity} x £ {item.price?.toFixed(2)}
                </p>

                {/* Desktop columns */}
                <p className="hidden md:block text-center text-[15px] font-bold text-secondary-300 dark:text-secondary-100">
                  {item.quantity}
                </p>
                <p className="hidden md:block text-right text-[15px] font-bold text-secondary-300 dark:text-secondary-100">
                  £ {item.price?.toFixed(2)}
                </p>

                {/* Total (different alignment on mobile vs desktop) */}
                <p className="text-right md:text-right text-[15px] font-bold text-secondary-400 dark:text-white">
                  £ {item.total?.toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Amount Due footer */}
        <div className="bg-secondary-400 dark:bg-[#0C0E16] px-6 md:px-8 py-6 flex items-center justify-between">
          <span className="text-white text-[13px]">Amount Due</span>
          <span className="text-white text-[24px] font-bold">
            {formattedTotal}
          </span>
        </div>
      </div>
    </div>
  );
};

export default SingleInvoiceDetails;
