import React from "react";
import { Navigate, Route, Routes, useParams } from "react-router-dom";
import AppLayout from "./ui/AppLayout";
import ScrollToTop from "./components/ScrollToTop";
import { Toaster } from "react-hot-toast";

// Direct imports ensure full synchronous rendering during SSR/prerendering
// and eliminate flash of loading spinner on initial visit
import Home from "./pages/Home";
import About from "./pages/About";
import GroupTrips from "./pages/GroupTrips";
import GroupExperience from "./pages/GroupExperience";
import TourDetail from "./pages/TourDetail";
import Gallery from "./pages/Gallery";
import ContactPage from "./pages/ContactPage";
import Tours from "./pages/Tours";
import Booking from "./pages/Booking";
import NotFound from "./pages/NotFound";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsConditions from "./pages/TermsConditions";
import CancellationPolicy from "./pages/CancellationPolicy";
import HoneymoonFamily from "./pages/HoneymoonFamily";
import Reviews from "./pages/Reviews";

/** Redirects an old tour URL (e.g. /short-escapes/:slug) to the same tour under its new path. */
function RedirectWithSlug({ to }) {
  const { slug } = useParams();
  return <Navigate to={`${to}/${slug}`} replace />;
}

export const AppRoutes = () => {
  return (
    <>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "#031d3d",
            color: "#fff",
            border: "1px solid rgba(74, 222, 128, 0.2)",
            borderRadius: "12px",
            fontSize: "14px",
            fontFamily: "var(--body-font)",
          },
        }}
      />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="group-trips" element={<GroupTrips />} />
          {/* Group experience pages; old /group-trips/<tour> links go on to /tours/<tour> */}
          <Route path="group-trips/:slug" element={<GroupExperience />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="tours" element={<Tours />} />
          <Route path="tours/:slug" element={<TourDetail />} />
          <Route path="booking" element={<Booking />} />
          <Route path="get-in-touch" element={<ContactPage />} />
          {/* Placeholder pages: content is coming */}
          <Route path="faq" element={<Navigate to="/get-in-touch" replace />} />
          <Route path="honeymoon-family" element={<HoneymoonFamily />} />
          <Route path="reviews" element={<Reviews />} />
          {/* Old URLs: the server sends a 301 redirect (.htaccess); these are the in-app fallback */}
          <Route path="travel-with-us" element={<Navigate to="/tours" replace />} />
          <Route path="short-escapes" element={<Navigate to="/group-trips" replace />} />
          <Route path="short-escapes/:slug" element={<RedirectWithSlug to="/tours" />} />
          <Route path="stories" element={<Navigate to="/group-trips" replace />} />
          <Route path="contact" element={<Navigate to="/get-in-touch" replace />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="terms-and-conditions" element={<TermsConditions />} />
          <Route path="cancellation-policy" element={<CancellationPolicy />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

export default AppRoutes;
