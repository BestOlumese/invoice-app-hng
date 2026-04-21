import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { FormInput, FormSelect } from "../../components/edit-invoice/FormFields";
import ItemList from "../../components/edit-invoice/ItemList";
import Sidebar from "../../components/partials/Sidebar";
import { useInvoiceStore } from "../../store/useInvoiceStore";
import { generateId, calculateDueDate, calculateTotal } from "../../utils/invoice";

const NewInvoice = () => {
  const navigate = useNavigate();
  const addInvoice = useInvoiceStore((state) => state.addInvoice);
  
  const [formData, setFormData] = useState({
    createdAt: new Date().toISOString().split("T")[0],
    paymentTerms: 30,
    description: "",
    clientName: "",
    clientEmail: "",
    senderAddress: { street: "", city: "", postCode: "", country: "" },
    clientAddress: { street: "", city: "", postCode: "", country: "" },
    items: [],
    status: "Pending",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") navigate("/");
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navigate]);

  const handleInputChange = (path, value) => {
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[path];
      return newErrors;
    });

    const keys = path.split(".");
    if (keys.length === 2) {
      setFormData((prev) => ({
        ...prev,
        [keys[0]]: { ...prev[keys[0]], [keys[1]]: value },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [path]: value }));
    }
  };

  const addItem = () => {
    setFormData((prev) => ({
      ...prev,
      items: [...prev.items, { name: "", quantity: 1, price: 0, total: 0 }],
    }));
  };

  const updateItem = (index, field, value) => {
    let finalValue = value;
    if ((field === "quantity" || field === "price") && value < 0) {
      finalValue = 0;
    }
    
    const newItems = [...formData.items];
    newItems[index] = { ...newItems[index], [field]: finalValue };
    newItems[index].total = newItems[index].quantity * newItems[index].price;
    setFormData((prev) => ({
      ...prev,
      items: newItems,
      total: calculateTotal(newItems)
    }));
  };

  const deleteItem = (index) => {
    const newItems = formData.items.filter((_, i) => i !== index);
    setFormData((prev) => ({
      ...prev,
      items: newItems,
      total: calculateTotal(newItems)
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.senderAddress?.street) newErrors["senderAddress.street"] = true;
    if (!formData.clientName) newErrors.clientName = true;
    if (!formData.clientEmail) newErrors.clientEmail = true;
    if (!formData.clientAddress?.street) newErrors["clientAddress.street"] = true;
    if (!formData.clientAddress?.city) newErrors["clientAddress.city"] = true;
    if (!formData.clientAddress?.postCode) newErrors["clientAddress.postCode"] = true;
    if (!formData.clientAddress?.country) newErrors["clientAddress.country"] = true;
    if (!formData.description) newErrors.description = true;

    if (formData.items.length === 0) {
      newErrors["items.empty"] = true;
    } else {
      formData.items.forEach((item, index) => {
        if (!item.name || !item.quantity || !item.price) {
          newErrors[`items.${index}`] = true;
        }
      });
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSaveSend = (e) => {
    e.preventDefault();
    if (validate()) {
      const newInvoice = {
        ...formData,
        id: generateId(),
        status: "Pending",
        paymentDue: calculateDueDate(formData.createdAt, formData.paymentTerms),
        total: calculateTotal(formData.items)
      };
      addInvoice(newInvoice);
      navigate("/");
    }
  };

  const handleSaveDraft = () => {
    const newInvoice = {
      ...formData,
      id: generateId(),
      status: "Draft",
      paymentDue: calculateDueDate(formData.createdAt, formData.paymentTerms),
      total: calculateTotal(formData.items)
    };
    addInvoice(newInvoice);
    navigate("/");
  };

  return (
    <div className="fixed top-[80px] lg:top-0 left-0 lg:left-[103px] right-0 bottom-0 z-50 flex overflow-hidden">
      <div className="absolute inset-0 bg-black/50" onClick={() => navigate("/")} />

      <div className="relative z-10 w-full max-w-[616px] bg-white dark:bg-[#141625] h-full overflow-y-auto sm:rounded-r-[20px]">
        <div className="px-6 pt-8 pb-32 md:px-14 md:pt-14">
          <h1 className="text-[24px] font-bold text-secondary-400 dark:text-white mb-12">
            New Invoice
          </h1>

          <form id="new-invoice-form" onSubmit={handleSaveSend}>
            <section className="mb-10">
              <h3 className="text-primary-100 font-bold text-[15px] mb-6">Bill From</h3>
              <div className="flex flex-col gap-6">
                <FormInput
                  label="Street Address"
                  value={formData.senderAddress.street}
                  onChange={(e) => handleInputChange("senderAddress.street", e.target.value)}
                  error={errors["senderAddress.street"]}
                />
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  <FormInput
                    label="City"
                    value={formData.senderAddress.city}
                    onChange={(e) => handleInputChange("senderAddress.city", e.target.value)}
                  />
                  <FormInput
                    label="Post Code"
                    value={formData.senderAddress.postCode}
                    onChange={(e) => handleInputChange("senderAddress.postCode", e.target.value)}
                  />
                  <FormInput
                    label="Country"
                    className="col-span-2 md:col-span-1"
                    value={formData.senderAddress.country}
                    onChange={(e) => handleInputChange("senderAddress.country", e.target.value)}
                  />
                </div>
              </div>
            </section>

            <section className="mb-10">
              <h3 className="text-primary-100 font-bold text-[15px] mb-6">Bill To</h3>
              <div className="flex flex-col gap-6">
                <FormInput
                  label="Client's Name"
                  value={formData.clientName}
                  onChange={(e) => handleInputChange("clientName", e.target.value)}
                  error={errors.clientName}
                />
                <FormInput
                  label="Client's Email"
                  type="email"
                  value={formData.clientEmail}
                  onChange={(e) => handleInputChange("clientEmail", e.target.value)}
                  error={errors.clientEmail}
                />
                <FormInput
                  label="Street Address"
                  value={formData.clientAddress.street}
                  onChange={(e) => handleInputChange("clientAddress.street", e.target.value)}
                  error={errors["clientAddress.street"]}
                />
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  <FormInput
                    label="City"
                    value={formData.clientAddress.city}
                    onChange={(e) => handleInputChange("clientAddress.city", e.target.value)}
                    error={errors["clientAddress.city"]}
                  />
                  <FormInput
                    label="Post Code"
                    value={formData.clientAddress.postCode}
                    onChange={(e) => handleInputChange("clientAddress.postCode", e.target.value)}
                    error={errors["clientAddress.postCode"]}
                  />
                  <FormInput
                    label="Country"
                    className="col-span-2 md:col-span-1"
                    value={formData.clientAddress.country}
                    onChange={(e) => handleInputChange("clientAddress.country", e.target.value)}
                    error={errors["clientAddress.country"]}
                  />
                </div>
              </div>
            </section>

            <section className="mb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <FormInput
                  label="Invoice Date"
                  type="date"
                  value={formData.createdAt}
                  onChange={(e) => handleInputChange("createdAt", e.target.value)}
                />
                <FormSelect
                  label="Payment Terms"
                  value={String(formData.paymentTerms)}
                  onChange={(e) => handleInputChange("paymentTerms", e.target.value)}
                  options={[
                    { label: "Net 1 Day", value: "1" },
                    { label: "Net 7 Days", value: "7" },
                    { label: "Net 14 Days", value: "14" },
                    { label: "Net 30 Days", value: "30" },
                  ]}
                />
              </div>
              <FormInput
                label="Project Description"
                value={formData.description}
                onChange={(e) => handleInputChange("description", e.target.value)}
                error={errors.description}
              />
            </section>

            <ItemList
              items={formData.items}
              onAddItem={addItem}
              onUpdateItem={updateItem}
              onDeleteItem={deleteItem}
              errors={errors}
            />

            {Object.keys(errors).length > 0 && (
              <div className="mt-8 space-y-1">
                <p className="text-accent-100 text-[10px] font-bold">- All fields must be added</p>
                {errors["items.empty"] && (
                  <p className="text-accent-100 text-[10px] font-bold">- An item must be added</p>
                )}
              </div>
            )}
          </form>
        </div>

        <div className="sticky bottom-0 bg-white dark:bg-[#141625] px-6 md:px-14 py-6 flex items-center justify-between shadow-[0_-20px_30px_rgba(0,0,0,0.05)]">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="bg-[#F9FAFE] hover:bg-secondary-100 dark:bg-primary-400 dark:hover:bg-[#1E2139] transition-colors h-12 px-6 md:px-8 rounded-full font-bold text-secondary-300 dark:text-secondary-100 text-[15px] cursor-pointer"
          >
            Discard
          </button>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleSaveDraft}
              className="bg-[#373B53] hover:bg-[#0C0E16] dark:bg-[#373B53] dark:hover:bg-[#1E2139] transition-colors h-12 px-4 md:px-6 rounded-full font-bold text-secondary-200 dark:text-secondary-100 text-[15px] cursor-pointer"
            >
              Save as Draft
            </button>
            <button
              type="submit"
              form="new-invoice-form"
              className="bg-primary-100 hover:bg-primary-200 transition-colors h-12 px-4 md:px-6 rounded-full font-bold text-white text-[15px] cursor-pointer"
            >
              Save & Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewInvoice;
