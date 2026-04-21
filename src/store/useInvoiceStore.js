import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { DUMMY_INVOICES } from "../constants";

export const useInvoiceStore = create(
  persist(
    (set, get) => ({
      invoices: DUMMY_INVOICES,
      
      addInvoice: (invoice) => 
        set((state) => ({ 
          invoices: [invoice, ...state.invoices] 
        })),
        
      updateInvoice: (id, updatedInvoice) => 
        set((state) => ({
          invoices: state.invoices.map((inv) => 
            inv.id === id ? { ...inv, ...updatedInvoice } : inv
          ),
        })),
        
      deleteInvoice: (id) => 
        set((state) => ({
          invoices: state.invoices.filter((inv) => inv.id !== id),
        })),
        
      markAsPaid: (id) => 
        set((state) => ({
          invoices: state.invoices.map((inv) => 
            inv.id === id ? { ...inv, status: "Paid" } : inv
          ),
        })),

      getInvoiceById: (id) => get().invoices.find((inv) => inv.id === id),
    }),
    {
      name: "invoice-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
