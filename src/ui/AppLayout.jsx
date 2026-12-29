import React, { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";
import Preloader from "../components/Preloader";
import PrivacyConsent from "../components/PrivacyConsent";

const AppLayout = () => {
  const [isAppLoading, setIsAppLoading] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const showFooter = !["/booking", "/get-in-touch"].includes(
    pathname.replace(/\/+$/, ""),
  );

  return (
    <div className="min-h-screen bg-[#021732] text-white">
      <Preloader onComplete={() => setIsAppLoading(false)} />

      <Header onMenuOpenChange={setIsMobileMenuOpen} />
      <main className="animate-in fade-in bg-transparent duration-1000">
        <Outlet />
      </main>
      {showFooter ? <Footer /> : null}
      {isMobileMenuOpen ? null : <WhatsAppButton />}
      <PrivacyConsent ready={!isAppLoading} />
    </div>
  );
};

export default AppLayout;
