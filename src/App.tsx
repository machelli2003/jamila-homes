import { Suspense, lazy, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { ShopProvider } from "@/context/ShopContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BagDrawer, SearchOverlay, Toast, WhatsAppFab } from "@/components/layout/Overlays";
import Home from "@/pages/Home";
const Shop = lazy(() => import("@/pages/Shop"));
const CollectionPage = lazy(() => import("@/pages/Collection"));
const CollectionsIndex = lazy(() => import("@/pages/CollectionsIndex"));
const ProductPage = lazy(() => import("@/pages/Product"));
const About = lazy(() => import("@/pages/About"));
const Showrooms = lazy(() => import("@/pages/Showrooms"));
const Contact = lazy(() => import("@/pages/Contact"));
const Bespoke = lazy(() => import("@/pages/Bespoke"));
const Inspiration = lazy(() => import("@/pages/Inspiration"));
const Wishlist = lazy(() => import("@/pages/Wishlist"));
const Checkout = lazy(() => import("@/pages/Checkout"));
const Account = lazy(() => import("@/pages/Account"));
import NotFound from "@/pages/NotFound";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

const TITLES: Record<string, string> = {
  "/": "Jamila Home — Luxury Furniture & Interiors, Accra",
  "/shop": "Catalogue — Jamila Home",
  "/collections": "Collections — Jamila Home",
  "/about": "About — Jamila Home",
  "/showrooms": "Showrooms — Jamila Home",
  "/contact": "Contact — Jamila Home",
  "/bespoke": "Bespoke Furniture — Jamila Home",
  "/inspiration": "Inspiration — Jamila Home",
  "/wishlist": "Wishlist — Jamila Home",
  "/checkout": "Request a Quotation — Jamila Home",
  "/account": "Account — Jamila Home",
};

function TitleSync() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (TITLES[pathname]) document.title = TITLES[pathname];
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <ShopProvider>
      <ScrollToTop />
      <TitleSync />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-espresso focus:px-4 focus:py-2 focus:text-ivory">Skip to content</a>
      <Header />
      <main id="main">
        <Suspense fallback={<div className="min-h-screen" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/collections" element={<CollectionsIndex />} />
          <Route path="/collections/:slug" element={<CollectionPage />} />
          <Route path="/product/:slug" element={<ProductPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/showrooms" element={<Showrooms />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/bespoke" element={<Bespoke />} />
          <Route path="/inspiration" element={<Inspiration />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/account" element={<Account />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </main>
      <Footer />
      <BagDrawer />
      <SearchOverlay />
      <Toast />
      <WhatsAppFab />
    </ShopProvider>
  );
}
