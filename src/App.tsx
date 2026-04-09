import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import CajaPage from "./pages/CajaPage";
import CocinaPage from "./pages/CocinaPage";
import MesasPage from "./pages/MesasPage";
import AlmacenPage from "./pages/AlmacenPage";
import ProductosPage from "./pages/ProductosPage";
import ClientesPage from "./pages/ClientesPage";
import VentasPage from "./pages/VentasPage";
import FacturacionPage from "./pages/FacturacionPage";
import ConfiguracionPage from "./pages/ConfiguracionPage";
import NotFound from "./pages/NotFound";
import CookieConsent from "./components/CookieConsent";
import InstallPWA from "./components/InstallPWA";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <CookieConsent />
      <InstallPWA />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/caja" element={<CajaPage />} />
          <Route path="/cocina" element={<CocinaPage />} />
          <Route path="/mesas" element={<MesasPage />} />
          <Route path="/almacen" element={<AlmacenPage />} />
          <Route path="/productos" element={<ProductosPage />} />
          <Route path="/clientes" element={<ClientesPage />} />
          <Route path="/ventas" element={<VentasPage />} />
          <Route path="/facturacion" element={<FacturacionPage />} />
          <Route path="/configuracion" element={<ConfiguracionPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
