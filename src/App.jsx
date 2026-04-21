import { Route, Routes } from "react-router";
import { ThemeProvider } from "./context/ThemeContext";
import Home from "./pages";
import InvoiceSingle from "./pages/invoice-single";
import EditInvoice from "./pages/edit-invoice";
import NewInvoice from "./pages/new-invoice";
import MainLayout from "./components/layout/MainLayout";

function App() {
  return (
    <ThemeProvider>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" index element={<Home />} />
          <Route path="/invoice/:id" element={<InvoiceSingle />} />
          <Route path="/edit-invoice/:id" element={<EditInvoice />} />
          <Route path="/new-invoice" element={<NewInvoice />} />
        </Route>
      </Routes>
    </ThemeProvider>
  );
}

export default App;
