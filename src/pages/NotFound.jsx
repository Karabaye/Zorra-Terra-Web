import React from "react";
import { ArrowLeft, Compass } from "lucide-react";
import AnimatedButton from "../components/ui/AnimatedButton";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#021732] text-white flex items-center justify-center px-4 sm:px-6 py-24 selection:bg-[#D4A574]/30">
      <div className="max-w-lg w-full text-center space-y-6">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/[0.04] border border-[#D4A574]/30 text-[#D4A574] mb-2 shadow-[0_0_50px_rgba(212,165,116,0.15)]">
          <Compass size={38} strokeWidth={1.5} />
        </div>

        <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-[#D4A574]">
          Error 404
        </p>

        <h1 className="text-4xl md:text-5xl font-light text-white leading-tight">
          Page Not Found
        </h1>

        <p className="zt-desc max-w-xl mx-auto">
          The path you followed does not exist or may have been moved. Let us help you find your way back to your journey.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <AnimatedButton
            to="/"
            showArrow={false}
            className="w-full sm:w-auto gap-2 px-8 py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest shadow-lg shadow-[#D4A574]/15"
          >
            <ArrowLeft size={15} />
            Return Home
          </AnimatedButton>
          <AnimatedButton
            to="/group-trips"
            variant="outline"
            className="w-full sm:w-auto gap-2 px-8 py-3.5 rounded-xl border text-xs font-semibold uppercase tracking-wider"
          >
            Explore Safaris
          </AnimatedButton>
        </div>
      </div>
    </div>
  );
}
