"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Bus,
  Mountain,
  Camera,
  Flame,
  Waves,
  TreePine,
  Home,
  MapPin,
  Church,
  ShoppingBag,
  Footprints,
  Sunset,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

const itineraryData = [
  {
    day: 1,
    title: "Delhi to Manali",
    subtitle: "Overnight Journey",
    icon: Bus,
    color: "blue",
    activities: [
      "Board comfortable Volvo/Semi-sleeper from Delhi",
      "Evening departure from Majnu Ka Tila",
      "Scenic night journey through Punjab & Himachal",
      "Dinner break enroute at Murthal/Chandigarh",
    ],
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=300&fit=crop",
  },
  {
    day: 2,
    title: "Manali Local Sightseeing",
    subtitle: "Explore the Heart of Manali",
    icon: Mountain,
    color: "cyan",
    activities: [
      "Hadimba Devi Temple – Ancient cave temple",
      "Vashisht Temple & Hot Springs",
      "Club House – Adventure activities",
      "Jogini Waterfall Trek – 3km scenic trek",
      "Mall Road Evening – Shopping & street food",
    ],
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=400&h=300&fit=crop",
  },
  {
    day: 3,
    title: "Solang Valley & Atal Tunnel",
    subtitle: "Adventure Day",
    icon: Camera,
    color: "orange",
    activities: [
      "Solang Valley – Snow point & adventure sports",
      "Atal Tunnel – World's longest highway tunnel",
      "Sissu – Stunning Himalayan landscapes",
      "Bonfire night with music & snacks",
      "Special dinner under the stars",
    ],
    image:
      "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=400&h=300&fit=crop",
  },
  {
    day: 4,
    title: "Kullu & Kasol",
    subtitle: "River Adventures & Hippie Town",
    icon: Waves,
    color: "emerald",
    activities: [
      "Kullu River Rafting – 14km white water adventure",
      "Optional Paragliding at Solang/Kullu",
      "Travel to Kasol – Israel of India",
      "Check-in to riverside camps",
      "Parvati River walk & local market explore",
    ],
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop",
  },
  {
    day: 5,
    title: "Chalal Trek & Manikaran",
    subtitle: "Spiritual & Nature Experience",
    icon: TreePine,
    color: "purple",
    activities: [
      "Chalal Trek – Scenic riverside trek",
      "Manikaran Sahib Gurudwara visit",
      "Natural hot springs experience",
      "Langar (community meal) at Gurudwara",
      "Evening departure for Delhi (overnight journey)",
    ],
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
  },
  {
    day: 6,
    title: "Delhi Arrival",
    subtitle: "Journey Ends",
    icon: Home,
    color: "blue",
    activities: [
      "Early morning arrival in Delhi",
      "Trip ends with beautiful memories",
      "Share your experiences with loved ones",
      "Plan your next adventure with us!",
    ],
    image:
      "https://images.unsplash.com/photo-1597040663342-45b6af3d91a5?w=400&h=300&fit=crop",
  },
];

const colorClasses = {
  blue: {
    bg: "bg-blue-500/20",
    border: "border-blue-500/30",
    text: "text-blue-400",
    glow: "shadow-blue-500/20",
    gradient: "from-blue-500 to-cyan-500",
  },
  cyan: {
    bg: "bg-cyan-500/20",
    border: "border-cyan-500/30",
    text: "text-cyan-400",
    glow: "shadow-cyan-500/20",
    gradient: "from-cyan-500 to-teal-500",
  },
  orange: {
    bg: "bg-orange-500/20",
    border: "border-orange-500/30",
    text: "text-orange-400",
    glow: "shadow-orange-500/20",
    gradient: "from-orange-500 to-amber-500",
  },
  emerald: {
    bg: "bg-emerald-500/20",
    border: "border-emerald-500/30",
    text: "text-emerald-400",
    glow: "shadow-emerald-500/20",
    gradient: "from-emerald-500 to-green-500",
  },
  purple: {
    bg: "bg-purple-500/20",
    border: "border-purple-500/30",
    text: "text-purple-400",
    glow: "shadow-purple-500/20",
    gradient: "from-purple-500 to-pink-500",
  },
};

export function Itinerary() {
  const [activeDay, setActiveDay] = useState(1);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="itinerary" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628] via-[#081020] to-[#0a1628]" />

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto" ref={ref}>
        <SectionHeading
          subtitle="Day by Day"
          title="Your Journey Itinerary"
          description="Every day is a new adventure waiting to unfold"
        />

        {/* Timeline Navigation */}
        <div className="flex justify-center mb-12 overflow-x-auto no-scrollbar pb-4">
          <div className="flex items-center gap-2 p-2 rounded-2xl bg-white/5 border border-white/10 flex-wrap md:flex-nowrap">
            {itineraryData.map((day, index) => {
              const colors = colorClasses[day.color as keyof typeof colorClasses];
              return (
                <button
                  key={day.day}
                  onClick={() => setActiveDay(day.day)}
                  className={cn(
                    "relative px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-300 whitespace-nowrap",
                    activeDay === day.day
                      ? `bg-gradient-to-r ${colors.gradient} text-white shadow-lg ${colors.glow}`
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  )}
                >
                  Day {day.day}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Day Content */}
        {itineraryData.map((day) => {
          const colors = colorClasses[day.color as keyof typeof colorClasses];
          const Icon = day.icon;

          if (day.day !== activeDay) return null;

          return (
            <motion.div
              key={day.day}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid lg:grid-cols-2 gap-8 items-center"
            >
              {/* Content */}
              <div className="order-2 lg:order-1">
                <div className="glass-card rounded-3xl p-8 md:p-10">
                  {/* Day Badge */}
                  <div className="flex items-center gap-4 mb-6">
                    <div
                      className={cn(
                        "w-14 h-14 rounded-2xl flex items-center justify-center",
                        colors.bg,
                        "border",
                        colors.border
                      )}
                    >
                      <Icon className={cn("w-7 h-7", colors.text)} />
                    </div>
                    <div>
                      <span
                        className={cn(
                          "text-sm font-medium",
                          colors.text
                        )}
                      >
                        Day {day.day}
                      </span>
                      <h3 className="text-2xl font-bold text-white">
                        {day.title}
                      </h3>
                      <p className="text-white/60 text-sm">{day.subtitle}</p>
                    </div>
                  </div>

                  {/* Activities */}
                  <ul className="space-y-4">
                    {day.activities.map((activity, actIndex) => (
                      <motion.li
                        key={actIndex}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: actIndex * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <div
                          className={cn(
                            "w-2 h-2 rounded-full mt-2 flex-shrink-0",
                            colors.bg.replace("/20", "")
                          )}
                          style={{
                            backgroundColor:
                              day.color === "blue"
                                ? "#3b82f6"
                                : day.color === "cyan"
                                ? "#06b6d4"
                                : day.color === "orange"
                                ? "#f97316"
                                : day.color === "emerald"
                                ? "#10b981"
                                : "#a855f7",
                          }}
                        />
                        <span className="text-white/80">{activity}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Image */}
              <div className="order-1 lg:order-2">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="relative rounded-3xl overflow-hidden aspect-[4/3] group"
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-700"
                    style={{ backgroundImage: `url('${day.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/80 via-transparent to-transparent" />
                  <div
                    className={cn(
                      "absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r",
                      colors.gradient
                    )}
                  />

                  {/* Day Number Overlay */}
                  <div className="absolute top-6 right-6">
                    <div
                      className={cn(
                        "w-16 h-16 rounded-2xl flex items-center justify-center glass",
                        colors.border,
                        "border"
                      )}
                    >
                      <span className="text-2xl font-bold text-white">
                        {String(day.day).padStart(2, "0")}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          );
        })}

        {/* Timeline Dots */}
        <div className="hidden lg:flex justify-center mt-12">
          <div className="flex items-center gap-3">
            {itineraryData.map((day, index) => {
              const colors = colorClasses[day.color as keyof typeof colorClasses];
              return (
                <div key={day.day} className="flex items-center">
                  <button
                    onClick={() => setActiveDay(day.day)}
                    className={cn(
                      "w-4 h-4 rounded-full transition-all duration-300",
                      activeDay === day.day
                        ? `bg-gradient-to-r ${colors.gradient} scale-125`
                        : "bg-white/20 hover:bg-white/40"
                    )}
                  />
                  {index < itineraryData.length - 1 && (
                    <div className="w-12 h-0.5 bg-white/10" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
