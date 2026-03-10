import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "@/components/ScrollToTop";
import Index from "./pages/Index";
import SharedHosting from "./pages/SharedHosting";
import EmailHosting from "./pages/EmailHosting";
import RegisterDomain from "./pages/RegisterDomain";
import TransferDomain from "./pages/TransferDomain";
import CyberSecurity from "./pages/CyberSecurity";
import SystemDevelopment from "./pages/SystemDevelopment";
import MobileApps from "./pages/MobileApps";
import HomeAutomation from "./pages/HomeAutomation";
import WebDesign from "./pages/WebDesign";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Products from "./pages/Products";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/hosting/web-hosting" element={<SharedHosting />} />
          <Route path="/hosting/email-hosting" element={<EmailHosting />} />
          <Route path="/domains/register-domain" element={<RegisterDomain />} />
          <Route path="/domains/transfer-domain" element={<TransferDomain />} />
          <Route path="/services/cyber-security" element={<CyberSecurity />} />
          <Route path="/services/system-development" element={<SystemDevelopment />} />
          <Route path="/services/mobile-apps" element={<MobileApps />} />
          <Route path="/services/home-automation" element={<HomeAutomation />} />
          <Route path="/services/web-design" element={<WebDesign />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
