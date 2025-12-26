"use client";

import Link from "next/link";
import { Mountain, Phone, Mail, MapPin, ArrowUp } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

const footerLinks = {
  quickLinks: [
    { href: "#home", label: "Home" },
    { href: "#overview", label: "About Trip" },
    { href: "#itinerary", label: "Itinerary" },
    { href: "#pricing", label: "Pricing" },
    { href: "#contact", label: "Contact Us" },
  ],
  places: [
    "Manali",
    "Solang Valley",
    "Atal Tunnel",
    "Kullu",
    "Kasol",
    "Manikaran Sahib",
  ],
};

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-gradient-to-b from-[#0a1628] to-[#050d18] pt-20 pb-8">
      {/* Decorative Top Border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6 group">
              <div className="relative">
               <Image src="/logo.png" alt="Logo" width={64} height={64} />
                <div className="absolute inset-0 bg-blue-400/20 blur-lg" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-white">
                  Trippanther
                </span>
                <span className="text-xs text-blue-300/70 uppercase tracking-widest -mt-1">
                  Tour & Travels
                </span>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Your gateway to premium travel experiences. Specializing in
              adventure trips to the majestic Himalayas with comfort and safety.
            </p>
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-green-500/20 border border-green-500/30 text-green-400 text-xs font-medium">
                Verified Agency
              </span>
              <span className="px-3 py-1 rounded-full bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 text-xs font-medium flex items-center gap-1">
                4.9 Rated
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-blue-400 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Places */}
          <div>
            <h4 className="text-white font-semibold mb-6">Places Covered</h4>
            <ul className="space-y-3">
              {footerLinks.places.map((place) => (
                <li
                  key={place}
                  className="text-white/60 text-sm flex items-center gap-2"
                >
                  <MapPin className="w-3 h-3 text-blue-400" />
                  {place}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+919243585890"
                  className="flex items-center gap-3 text-white/60 hover:text-blue-400 transition-colors text-sm group"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                    <Phone className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <span className="block text-white/40 text-xs">
                      Call Us
                    </span>
                    <span className="text-white/80">+91 9243585890</span>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href="mailto:infotrippanther@gmail.com"
                  className="flex items-center gap-3 text-white/60 hover:text-blue-400 transition-colors text-sm group"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                    <Mail className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <span className="block text-white/40 text-xs">
                      Email Us
                    </span>
                    <span className="text-white/80 text-xs md:text-sm">
                      infotrippanther@gmail.com
                    </span>
                  </div>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Trippanther Tour & Travels. All rights
            reserved.
          </p>

          <a href="www.croft.co.in" target="_blank" rel="noopener noreferrer">
            <p className="text-primary hover:text-white/80 transition-colors text-sm text-center md:text-left">
              Powered by Croft
            </p>
          </a>
          {/* Back to Top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 hover:text-white text-sm transition-all"
          >
            <ArrowUp className="w-4 h-4" />
            Back to Top
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
