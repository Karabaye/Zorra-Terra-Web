import React, { useState, useEffect } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  X,
  Clock,
  Phone,
  Info,
} from "lucide-react";
import { eventsData } from "../utilities/eventsData";




// ============================================================================
// UPCOMING EVENTS COMPONENT
// ============================================================================

const UpcomingEvents = () => {
    const [currentEventIndex, setCurrentEventIndex] = useState(0);
    const [viewedImage, setViewedImage] = useState(null);
    
    // Automatically filter out expired events
    const activeEvents = eventsData.filter(event => {
        if (event.date?.includes("May")) {
            return false;
        }
        const eventDate = new Date(event.date);
        // If the date string is not a specific, parseable date (like "Upcoming Dates Available"), keep it
        if (isNaN(eventDate.getTime())) {
            return true;
        }
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return eventDate >= today;
    });

    const event = activeEvents.length > 0 ? activeEvents[currentEventIndex % activeEvents.length] : null;

    useEffect(() => {
        if (activeEvents.length <= 1) return;
        const timer = setInterval(() => {
            setCurrentEventIndex((prev) => (prev + 1) % activeEvents.length);
        }, 10000);
        return () => clearInterval(timer);
    }, [activeEvents.length]);

    if (!event) return null;

    return (
        <section className="py-20 relative overflow-hidden bg-[#021732]">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <AnimatePresence mode="wait">
                    <Motion.div
                        key={event.image}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 0.15, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 1.5 }}
                        className="absolute inset-0"
                    >
                        <img
                            src={event.image}
                            alt=""
                            className="w-full h-full object-cover blur-2xl scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[#021732] via-transparent to-[#021732]" />
                        <div className="absolute inset-0 bg-[#021732]/40" />
                    </Motion.div>
                </AnimatePresence>
            </div>

            <div className="container mx-auto px-6 md:px-10 lg:px-16 max-w-7xl relative z-10">
                <div className="mb-16 text-center">
                    <Motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-light text-white leading-tight"
                    >
                        Upcoming <span className="text-white">Journeys</span>
                    </Motion.h2>
                </div>

                <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-12 items-start">
                    <div className="lg:col-span-7 space-y-8 relative z-10">
                        <AnimatePresence mode="wait">
                            <Motion.div
                                key={event.id}
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 30 }}
                                transition={{ duration: 0.6, ease: "easeOut" }}
                                className="space-y-8"
                            >
                                <div className="space-y-3">
                                    <Motion.div
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.1 }}
                                        className="inline-block"
                                    >
                                        <h4 className="text-[#D4A574] font-serif italic text-lg md:text-xl">
                                            {event.subtitle}
                                        </h4>
                                        <div className="h-[1px] w-full bg-gradient-to-r from-[#D4A574] to-transparent mt-1.5" />
                                    </Motion.div>

                                    <Motion.h3
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.2 }}
                                        className="text-4xl md:text-5xl font-light text-white leading-tight"
                                    >
                                        {event.title}
                                    </Motion.h3>
                                </div>

                                <Motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="text-base md:text-lg text-white/60 font-light leading-relaxed max-w-2xl"
                                >
                                    {event.description}
                                </Motion.p>

                                <Motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="grid grid-cols-1 sm:grid-cols-2 gap-y-10 gap-x-12 pt-6"
                                >
                                    {[
                                        { label: 'Timeline', value: event.date, icon: Calendar },
                                        { label: 'Logistics', value: event.time, icon: Clock },
                                        { label: 'Investment', value: event.fees, icon: Info },
                                        { label: 'Reservations', value: event.transport, icon: Phone }
                                    ].map((item, idx) => (
                                        <div key={idx} className="space-y-3 group">
                                            <div className="flex items-center gap-3">
                                                <div className="w-px h-4 bg-[#D4A574] group-hover:h-6 transition-all duration-300" />
                                                <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4A574] font-bold opacity-70">
                                                    {item.label}
                                                </span>
                                            </div>
                                            <p className="text-white text-lg md:text-xl font-light leading-snug tracking-wide">
                                                {item.value}
                                            </p>
                                        </div>
                                    ))}
                                </Motion.div>

                                <Motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 }}
                                    className="pt-6"
                                >
                                    <AnimatedButton
                                        to="/booking"
                                        state={{ packageName: event.title }}
                                        className="flex w-fit gap-3 px-10 py-4 rounded-lg text-[10px] font-bold uppercase tracking-[0.2em] shadow-lg shadow-[#D4A574]/10 [--ab-badge:15px]"
                                    >
                                        Book Your Spot Now
                                    </AnimatedButton>
                                </Motion.div>
                            </Motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="lg:col-span-5 relative">
                        <Motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="relative"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-[#D4A574]/20 via-[#4a9eff]/10 to-transparent blur-3xl -z-10 scale-110" />

                            <div
                                className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-xl border border-white/10 bg-white/[0.02] cursor-pointer group/img"
                                onClick={() => setViewedImage(event.image)}
                            >
                                <AnimatePresence mode="wait">
                                    <Motion.img
                                        key={event.image}
                                        src={event.image}
                                        alt={event.title}
                                        initial={{ opacity: 0, scale: 1.05 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.98 }}
                                        transition={{ duration: 0.6, ease: "easeOut" }}
                                        className="w-full h-full object-contain transition-transform duration-[5s] group-hover/img:scale-105"
                                    />
                                </AnimatePresence>

                                <div className="absolute inset-x-0 bottom-0 py-4 bg-gradient-to-t from-black/60 to-transparent flex justify-center opacity-0 group-hover/img:opacity-100 transition-opacity">
                                    <span className="text-[10px] text-white uppercase tracking-widest font-medium">Click to View</span>
                                </div>
                            </div>

                            <div className="absolute -bottom-6 sm:bottom-auto sm:-right-6 lg:-right-10 sm:top-1/2 sm:-translate-y-1/2 flex sm:flex-col gap-3 justify-center w-full sm:w-auto">
                                {activeEvents.map((_, idx) => (
                                    <Motion.button
                                        key={idx}
                                        onClick={() => setCurrentEventIndex(idx)}
                                        className={`relative rounded-full transition-all duration-300 ${idx === currentEventIndex
                                            ? "w-10 sm:w-3 sm:h-10 h-3 bg-gradient-to-r from-[#D4A574] to-[#4a9eff]"
                                            : "w-3 h-3 bg-white/20 hover:bg-white/40"
                                            }`}
                                        whileHover={{ scale: 1.2 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        {idx === currentEventIndex && (
                                            <Motion.div
                                                className="absolute inset-0 rounded-full bg-gradient-to-r from-[#D4A574] to-[#4a9eff] blur-md"
                                                animate={{ opacity: [0.5, 1, 0.5] }}
                                                transition={{ duration: 2, repeat: Infinity }}
                                            />
                                        )}
                                    </Motion.button>
                                ))}
                            </div>
                        </Motion.div>

                        <Motion.div
                            className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br from-[#D4A574]/20 to-transparent blur-2xl pointer-events-none"
                            animate={{
                                scale: [1, 1.2, 1],
                                opacity: [0.3, 0.6, 0.3]
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        />
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {viewedImage && (
                    <Motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8"
                    >
                        <Motion.div
                            className="absolute inset-0 bg-black/98 backdrop-blur-2xl"
                            onClick={() => setViewedImage(null)}
                        />

                        <Motion.div
                            initial={{ scale: 0.98, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.98, opacity: 0 }}
                            transition={{ type: "spring", damping: 30, stiffness: 300 }}
                            className="relative z-10 w-full h-full flex items-center justify-center pointer-events-none"
                        >
                            <img
                                src={viewedImage}
                                alt="Exclusive Tour Detail"
                                className="max-w-full max-h-full object-contain shadow-[0_0_80px_rgba(0,0,0,0.5)] pointer-events-auto"
                            />
                        </Motion.div>

                        <Motion.button
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.15)" }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setViewedImage(null)}
                            className="absolute top-4 right-4 sm:top-8 sm:right-8 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-black/60 sm:bg-white/5 border border-white/20 sm:border-white/10 flex items-center justify-center text-white/90 sm:text-white/70 hover:text-white transition-all duration-300 backdrop-blur-xl z-[210] group"
                            title="Close View"
                        >
                            <X size={20} className="sm:hidden transition-transform duration-300 group-hover:rotate-90" />
                            <X size={28} className="hidden sm:block transition-transform duration-300 group-hover:rotate-90" />
                        </Motion.button>
                    </Motion.div>
                )}
            </AnimatePresence>

            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes shimmer {
                    0% { background-position: -1000px 0; }
                    100% { background-position: 1000px 0; }
                }
                @keyframes pulse-glow {
                    0%, 100% { opacity: 0.5; }
                    50% { opacity: 1; }
                }
                button, a {
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                }
                `
            }} />
        </section>
    );
};

// ============================================================================
// MAIN SHORT ESCAPE TOURS COMPONENT
// ============================================================================

import PageHero from "../components/PageHero";
import AnimatedButton from "../components/ui/AnimatedButton";

const ShortEscapeTours = () => {
    return (
        <div className="bg-[#021732]">
            <div className="min-h-screen bg-[#021732] text-white selection:bg-white/10 overflow-x-hidden relative">
                <PageHero
                    subtitle="Group Trips"
                    title="Experience Rwanda Even in Just a Few Days"
                    image="group-trips"
                />

                {/* --- TOURS SHOWCASE SECTION --- */}
                <section className="relative z-20 pb-16 md:pb-32 pt-10 md:pt-16">
                    <div className="container mx-auto px-4 sm:px-6 md:px-10 lg:px-16 max-w-7xl">

                       
                        <div className="mb-12 md:mb-16">

                            {/* The page title is in the hero above */}
                            {/* Two-column body — copy left, Perfect For right */}
                            <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-8 md:gap-12 lg:gap-20 items-start">

                                {/* Left: intro paragraphs */}
                                <Motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 }}
                                    className="space-y-4"
                                >
                                    {[
                                        "Not everyone has weeks to travel but that doesn’t mean you should miss out on Rwanda’s magic.",
                                        "At Zoravia Terra Journeys, we design private, experience-led safaris and short escape tours in Rwanda for travellers who value comfort, authenticity, and meaningful connection.",
                                        "Whether you have one day or a full weekend, our journeys are crafted to give you deep, unhurried experiences not rushed itineraries. From wildlife safaris to mountain hikes and peaceful nature retreats, each escape is designed to feel personal and unforgettable.",
                                        "Every experience is led by licensed local guides and carefully planned around park regulations and permit availability; ensuring a seamless, safe, and responsible travel experience.",
                                    ].map((text, i) => (
                                        <Motion.p
                                            key={i}
                                            initial={{ opacity: 0, y: 10 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.1 + i * 0.1 }}
                                            className="text-sm md:text-base text-white/60 leading-relaxed font-light"
                                        >
                                            {text}
                                        </Motion.p>
                                    ))}
                                </Motion.div>

                                {/* Right: Perfect For */}
                                <Motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.4 }}
                                    className="lg:pt-1"
                                >
                                    <p className="text-xs md:text-sm text-[#D4A574] font-medium uppercase tracking-[0.2em] mb-4 sm:mb-5">
                                        Perfect For
                                    </p>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-3">
                                        {[
                                            "Busy professionals",
                                            "Weekend adventurers",
                                            "Friends & couples",
                                            "Travellers adding Rwanda to a bigger Africa trip"
                                        ].map((item, index) => (
                                            <Motion.div
                                                key={index}
                                                initial={{ opacity: 0, x: -10 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: 0.5 + index * 0.08 }}
                                                className="flex items-center gap-3 p-3 sm:p-3.5 rounded-lg bg-white/[0.03] border border-white/[0.07] hover:bg-white/[0.05] transition-all duration-300"
                                            >
                                                <div className="w-1.5 h-1.5 rounded-full bg-[#D4A574] shrink-0" />
                                                <span className="text-sm text-white/55 font-light">{item}</span>
                                            </Motion.div>
                                        ))}
                                    </div>
                                </Motion.div>

                            </div>
                        </div>

                        {/* Our 1 and 2-day tours moved to the Tours page */}
                        <div className="flex flex-col items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-10 text-center">
                            <p className="font-display text-2xl sm:text-3xl font-light text-white">
                                Looking for our 1 and 2-day tours?
                            </p>
                            <AnimatedButton
                                to="/tours"
                                className="gap-2 rounded-xl px-8 py-3.5 text-[15px] font-bold tracking-wide"
                            >
                                See All Tours
                            </AnimatedButton>
                        </div>
                    </div>
                </section>

                {/* --- UPCOMING EVENTS SECTION --- */}
                <UpcomingEvents />

                <style dangerouslySetInnerHTML={{
                    __html: `
                    .custom-scrollbar::-webkit-scrollbar {
                        width: 5px;
                    }
                    .custom-scrollbar::-webkit-scrollbar-track {
                        background: transparent;
                    }
                    .custom-scrollbar::-webkit-scrollbar-thumb {
                        background: rgba(255, 255, 255, 0.1);
                        border-radius: 10px;
                    }
                    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                        background: rgba(255, 255, 255, 0.2);
                    }
                    `}}
                />
            </div>
        </div>
    );
};

export default ShortEscapeTours;
