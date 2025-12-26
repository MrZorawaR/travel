"use client";

import { motion } from "framer-motion";
import {
  Check,
  X,
  Bus,
  Bed,
  Utensils,
  Camera,
  Shield,
  HeartPulse,
  Wallet,
  Ticket,
  Mountain,
  CloudRain,
  Receipt,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

const inclusions = [
  { icon: Bus, label: "Transportation (Volvo/Semi-sleeper)" },
  { icon: Bed, label: "Accommodation (Hotels & Camps)" },
  { icon: Utensils, label: "Breakfast & Dinner" },
  { icon: Camera, label: "All sightseeing as per itinerary" },
  { icon: Shield, label: "Driver, Toll & Permit charges" },
  { icon: HeartPulse, label: "First Aid & Medical Kit" },
];

const exclusions = [
  { icon: Wallet, label: "Personal expenses" },
  { icon: Ticket, label: "Entry tickets to attractions" },
  { icon: Mountain, label: "Adventure activities cost" },
  { icon: Receipt, label: "5% GST on total amount" },
  { icon: CloudRain, label: "Natural calamity impacts" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3 },
  },
};

export function Inclusions() {
  return (
    <section className="section-padding relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628] via-[#081020] to-[#0a1628]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionHeading
          subtitle="What's Covered"
          title="Inclusions & Exclusions"
          description="Transparency in everything we offer"
        />

        <div className="grid md:grid-cols-2 gap-8">
          {/* Inclusions */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-8"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-green-500/20 border border-green-500/30 flex items-center justify-center">
                <Check className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-xl font-bold text-white">
                What&apos;s Included
              </h3>
            </div>

            <motion.ul
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-4"
            >
              {inclusions.map((item, index) => (
                <motion.li
                  key={index}
                  variants={itemVariants}
                  className="flex items-center gap-4 p-4 rounded-xl bg-green-500/5 hover:bg-green-500/10 border border-green-500/10 hover:border-green-500/20 transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-green-400" />
                  </div>
                  <span className="text-white/90">{item.label}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Exclusions */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-8"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-red-500/20 border border-red-500/30 flex items-center justify-center">
                <X className="w-6 h-6 text-red-400" />
              </div>
              <h3 className="text-xl font-bold text-white">
                What&apos;s Not Included
              </h3>
            </div>

            <motion.ul
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-4"
            >
              {exclusions.map((item, index) => (
                <motion.li
                  key={index}
                  variants={itemVariants}
                  className="flex items-center gap-4 p-4 rounded-xl bg-red-500/5 hover:bg-red-500/10 border border-red-500/10 hover:border-red-500/20 transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-red-400" />
                  </div>
                  <span className="text-white/90">{item.label}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>

        {/* Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 p-6 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-center"
        >
          <p className="text-blue-300/80 text-sm">
            <strong className="text-blue-300">Tip:</strong> Adventure activities
            like river rafting and paragliding can be booked on-site at
            discounted group rates.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
