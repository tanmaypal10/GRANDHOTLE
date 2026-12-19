import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";

const Index = lazy(() => import("./pages/Index"));
const Auth = lazy(() => import("./pages/Auth"));
const GuestPortal = lazy(() => import("./pages/GuestPortal"));
const StaffDashboard = lazy(() => import("./pages/StaffDashboard"));
const RoomsPage = lazy(() => import("./pages/RoomsPage"));
const RoomDetails = lazy(() => import("./pages/RoomDetails"));
const Booking = lazy(() => import("./pages/Booking"));
const AboutPage = lazy(() => import("./pages/About"));
const DiningPage = lazy(() => import("./pages/Dining"));
const AmenitiesPage = lazy(() => import("./pages/Amenities"));
const GalleryPage = lazy(() => import("./pages/GalleryPage"));
const OffersPage = lazy(() => import("./pages/Offers"));
const ContactPage = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const PageLoader = () => (
  <div className="min-h-screen bg-ivory flex items-center justify-center">
    <div className="text-center">
      <div className="font-display text-2xl tracking-[0.3em] text-ink">GRAND<span className="text-champagne">HOTEL</span></div>
      <div className="mt-3 text-xs uppercase tracking-[0.3em] text-[#858585]">Preparing your experience</div>
    </div>
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/guest-portal" element={<GuestPortal />} />
              <Route path="/staff-dashboard" element={<StaffDashboard />} />
              <Route path="/rooms" element={<RoomsPage />} />
              <Route path="/rooms/:id" element={<RoomDetails />} />
              <Route path="/booking/:roomId" element={<Booking />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/dining" element={<DiningPage />} />
              <Route path="/amenities" element={<AmenitiesPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/offers" element={<OffersPage />} />
              <Route path="/contact" element={<ContactPage />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
