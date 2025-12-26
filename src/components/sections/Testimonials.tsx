"use client";

import { useRef, useState} from "react";
import { motion } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight, User } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Delhi",
    rating: 5,
    text: "An absolutely magical experience! The entire trip was perfectly organized. From the cozy stays to the breathtaking views of Solang Valley, everything exceeded my expectations. The team was super helpful and made sure everyone had a great time.",
    trip: "Manali New Year Trip 2025",
  },
  {
    id: 2,
    name: "Rahul Verma",
    location: "Mumbai",
    rating: 5,
    text: "This was my first trip with Trippanther and I'm already planning my next one! The bonfire nights, river rafting, and the Kasol camps were highlights. Great value for money and amazing memories.",
    trip: "Kasol Adventure Trip",
  },
  {
    id: 3,
    name: "Sneha Patel",
    location: "Bangalore",
    rating: 5,
    text: "The Atal Tunnel experience was surreal! The trip captain was knowledgeable and fun. Loved the group vibes and made some great friends. Highly recommend for solo travelers!",
    trip: "Manali & Kasol Trip",
  },
  {
    id: 4,
    name: "Amit Kumar",
    location: "Jaipur",
    rating: 5,
    text: "Perfect winter getaway! The snow activities at Solang were amazing. Food was delicious, stays were comfortable. The team handled everything professionally. Will definitely travel with them again.",
    trip: "New Year Special 2025",
  },
  {
    id: 5,
    name: "Neha Gupta",
    location: "Chennai",
    rating: 5,
    text: "What an incredible journey! The Chalal trek and Manikaran visit were spiritual experiences. The riverside camping in Kasol was the highlight. Thank you Trippanther for an unforgettable trip!",
    trip: "Kasol Backpacking Trip",
  },
];

export function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollButtons = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
      setTimeout(checkScrollButtons, 300);
    }
  };

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628] via-[#081020] to-[#0a1628]" />

      {/* Decorative */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeading
          subtitle="Testimonials"
          title="What Our Travelers Say"
          description="Real experiences from our happy travelers"
        />

        {/* Navigation Buttons */}
        <div className="flex justify-end gap-2 mb-8 px-4">
          <Button
            variant="outline"
            size="icon"
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            className="w-10 h-10 rounded-full border-white/20 bg-white/5 hover:bg-white/10 text-white disabled:opacity-30"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            className="w-10 h-10 rounded-full border-white/20 bg-white/5 hover:bg-white/10 text-white disabled:opacity-30"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>

        {/* Testimonials Carousel */}
        <div
          ref={scrollRef}
          onScroll={checkScrollButtons}
          className="flex gap-6 overflow-x-auto no-scrollbar pb-4 px-4 snap-x snap-mandatory"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex-shrink-0 w-[350px] md:w-[400px] snap-start"
            >
              <div className="glass-card rounded-3xl p-8 h-full flex flex-col hover:border-blue-500/30 transition-all duration-300">
                {/* Quote Icon */}
                <div className="mb-6">
                  <Quote className="w-10 h-10 text-blue-400/30" />
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-yellow-400 fill-yellow-400"
                    />
                  ))}
                </div>

                {/* Text */}
                <p className="text-white/80 leading-relaxed mb-6 flex-grow">
                  "{testimonial.text}"
                </p>

                {/* Trip Badge */}
                <div className="mb-6">
                  <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs">
                    {testimonial.trip}
                  </span>
                </div>

                {/* Author */}
                <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">
                      {testimonial.name}
                    </p>
                    <p className="text-white/50 text-sm">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Aggregate Rating */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-4 px-6 py-4 rounded-2xl glass-card">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 text-yellow-400 fill-yellow-400"
                />
              ))}
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div className="text-left">
              <p className="text-white font-bold text-lg">4.9 out of 5</p>
              <p className="text-white/50 text-sm">Based on 150+ reviews</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
