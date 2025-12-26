"use client";

import { motion } from "framer-motion";
import {
  Bed,
  Mountain,
  Utensils,
  Wifi,
  Car,
  Eye,
  Tent,
  Waves,
  Flame,
  Star,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

const accommodations = [
  {
    name: "Hotel Mountain Cliff",
    type: "Premium Hotel",
    location: "Manali",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop",
    amenities: [
      { icon: Bed, label: "Comfortable Beds" },
      { icon: Eye, label: "Scenic Valley View" },
      { icon: Utensils, label: "Hygienic Food" },
      { icon: Wifi, label: "Free Wi-Fi" },
    ],
    description:
      "Experience comfort in our carefully selected premium hotel with stunning mountain views and modern amenities.",
  },
  {
    name: "Kasol Riverside Camps",
    type: "Adventure Camps",
    location: "Kasol",
    image:
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&h=400&fit=crop",
    amenities: [
      { icon: Tent, label: "Swiss Tents" },
      { icon: Waves, label: "River View" },
      { icon: Flame, label: "Bonfire Night" },
      { icon: Utensils, label: "Campfire Dinner" },
    ],
    description:
      "Immerse yourself in nature with our riverside camping experience along the beautiful Parvati River.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function Accommodation() {
  return (
    <section id="gallery" className="section-padding relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628] via-[#0d1e35] to-[#0a1628]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeading
          subtitle="Where You'll Stay"
          title="Premium Accommodations"
          description="Handpicked stays that blend comfort with adventure"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-8"
        >
          {accommodations.map((accommodation, index) => (
            <motion.div
              key={accommodation.name}
              variants={itemVariants}
              className="group"
            >
              <div className="glass-card rounded-3xl overflow-hidden hover:border-blue-500/30 transition-all duration-500">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-700"
                    style={{ backgroundImage: `url('${accommodation.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-transparent to-transparent" />

                  {/* Type Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1.5 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-sm font-medium backdrop-blur-sm">
                      {accommodation.type}
                    </span>
                  </div>

                  {/* Location */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <Mountain className="w-4 h-4 text-white/70" />
                    <span className="text-white/90 text-sm">
                      {accommodation.location}
                    </span>
                  </div>

                  {/* Rating */}
                  <div className="absolute bottom-4 right-4 flex items-center gap-1 px-2 py-1 rounded-full bg-yellow-500/20 border border-yellow-500/30">
                    <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                    <span className="text-yellow-300 text-xs font-medium">
                      4.8
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 md:p-8">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {accommodation.name}
                  </h3>
                  <p className="text-white/60 text-sm mb-6 leading-relaxed">
                    {accommodation.description}
                  </p>

                  {/* Amenities */}
                  <div className="grid grid-cols-2 gap-4">
                    {accommodation.amenities.map((amenity) => (
                      <div
                        key={amenity.label}
                        className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                      >
                        <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                          <amenity.icon className="w-4 h-4 text-blue-400" />
                        </div>
                        <span className="text-white/80 text-sm">
                          {amenity.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Features Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-white/50 text-sm">
            Similar quality accommodations may be provided based on availability
          </p>
        </motion.div>
      </div>
    </section>
  );
}
