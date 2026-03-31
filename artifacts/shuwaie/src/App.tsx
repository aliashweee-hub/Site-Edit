import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import DesignRequest from "./pages/DesignRequest";
import Search from "./pages/Search";
import AdminLogin from "./pages/AdminLogin";
import Dashboard from "./pages/admin/Dashboard";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminMessages from "./pages/admin/AdminMessages";
import AdminReviews from "./pages/admin/AdminReviews";
import AdminContent from "./pages/admin/AdminContent";
import AdminImages from "./pages/admin/AdminImages";
import AdminOffers from "./pages/admin/AdminOffers";
import AdminAnalytics from "./pages/admin/AdminAnalytics";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/من-نحن" element={<About />} />
          <Route path="/خدماتنا" element={<Services />} />
          <Route path="/معرض-الأعمال" element={<Gallery />} />
          <Route path="/تواصل-معنا" element={<Contact />} />
          <Route path="/طلب-تصميم" element={<DesignRequest />} />
          <Route path="/سياسة-الخصوصية" element={<Privacy />} />
          <Route path="/شروط-الاستخدام" element={<Terms />} />
          <Route path="/بحث" element={<Search />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<Dashboard />} />
          <Route path="/admin/orders" element={<AdminOrders />} />
          <Route path="/admin/messages" element={<AdminMessages />} />
          <Route path="/admin/reviews" element={<AdminReviews />} />
          <Route path="/admin/content" element={<AdminContent />} />
          <Route path="/admin/images" element={<AdminImages />} />
          <Route path="/admin/offers" element={<AdminOffers />} />
          <Route path="/admin/analytics" element={<AdminAnalytics />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
