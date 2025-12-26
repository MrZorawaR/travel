"use client";

import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  Users,
  MapPin,
  Mountain,
  Tent,
  Waves,
  TreePine,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import Image from "next/image";

const places = [
  { name: "Manali", icon: '/manali.webp' },
  { name: "Solang Valley", icon: '/solang.webp' },
  { name: "Atal Tunnel", icon: '/atal-tunnel.webp' },
  { name: "Sissu", icon: '/sissu.webp' },
  { name: "Kullu", icon: '/kullu.webp' },
  { name: "Kasol", icon: '/kasol.webp' },
  { name: "Parvati River", icon: '/parvati-river.webp' },
  { name: "Chalal Trek", icon: '/chalal-trek.webp' },
  { name: "Manikaran Sahib", icon: '/manikaran.webp' },
];

const tripDetails = [
  { icon: Clock, label: "Duration", value: "5 Nights / 6 Days" },
  { icon: Calendar, label: "Dates", value: "15 Dec – 5 Jan" },
  { icon: Users, label: "Organized By", value: "Trippanther Tour & Travels" },
  { icon: MapPin, label: "Starting Point", value: "Delhi" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function TripOverview() {
  return (
    <section id="overview" className="section-padding relative">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628] via-[#0d1e35] to-[#0a1628]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeading
          subtitle="About This Trip"
          title="5N / 6D Premium Travel Experience"
          description="Embark on an unforgettable journey through the majestic Himalayas with our carefully curated New Year Special package"
        />

        {/* Trip Details Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16"
        >
          {tripDetails.map((detail) => (
            <motion.div
              key={detail.label}
              variants={itemVariants}
              className="glass-card rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 group"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                  <detail.icon className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-white/50 text-sm mb-1">{detail.label}</p>
                  <p className="text-white font-semibold text-sm lg:text-base">
                    {detail.value}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Places Covered */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-3xl p-8 md:p-12"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-orange-400" />
            </div>
            <h3 className="text-xl font-bold text-white">Places Covered</h3>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 gap-4"
          >
            {places.map((place, index) => (
              <motion.div
                key={place.name}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative group"
              >
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/30 hover:bg-blue-500/10 transition-all duration-300 text-center">
                  <Image src={place.icon} alt={place.name} width={1024} height={1024} className="w-32 h-32 md:w-64 md:h-64 mx-auto mb-3 text-blue-400 group-hover:text-blue-300 transition-colors rounded-md object-cover" />
                  <p className="text-white/80 text-sm font-medium group-hover:text-white transition-colors">
                    {place.name}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
