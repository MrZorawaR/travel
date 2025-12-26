"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  MessageCircle,
  Clock,
  CheckCircle,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9243585890",
    href: "tel:+919243585890",
    color: "blue",
  },
  {
    icon: Mail,
    label: "Email",
    value: "infotrippanther@gmail.com",
    href: "mailto:infotrippanther@gmail.com",
    color: "cyan",
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "Within 2 hours",
    href: null,
    color: "orange",
  },
];

export function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormState({ name: "", email: "", phone: "", message: "" });

    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628] via-[#0d1e35] to-[#0a1628]" />

      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionHeading
          subtitle="Get In Touch"
          title="Book Your Adventure"
          description="Ready to embark on your journey? Contact us now!"
        />

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Info Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => {
                const colorClasses = {
                  blue: "bg-blue-500/20 border-blue-500/30 text-blue-400",
                  cyan: "bg-cyan-500/20 border-cyan-500/30 text-cyan-400",
                  orange:
                    "bg-orange-500/20 border-orange-500/30 text-orange-400",
                };

                return (
                  <motion.div
                    key={info.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {info.href ? (
                      <a
                        href={info.href}
                        className="flex items-center gap-4 p-5 rounded-2xl glass-card hover:border-blue-500/30 transition-all group"
                      >
                        <div
                          className={cn(
                            "w-14 h-14 rounded-2xl border flex items-center justify-center",
                            colorClasses[info.color as keyof typeof colorClasses]
                          )}
                        >
                          <info.icon className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-white/50 text-sm">{info.label}</p>
                          <p className="text-white font-semibold group-hover:text-blue-300 transition-colors">
                            {info.value}
                          </p>
                        </div>
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 p-5 rounded-2xl glass-card">
                        <div
                          className={cn(
                            "w-14 h-14 rounded-2xl border flex items-center justify-center",
                            colorClasses[info.color as keyof typeof colorClasses]
                          )}
                        >
                          <info.icon className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-white/50 text-sm">{info.label}</p>
                          <p className="text-white font-semibold">
                            {info.value}
                          </p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold py-6 shadow-lg shadow-green-500/25"
                asChild
              >
                <a
                  href="https://wa.me/919243585890?text=Hi! I'm interested in the Manali & Kasol New Year Trip."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  WhatsApp
                </a>
              </Button>
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold py-6 shadow-lg shadow-blue-500/25"
                asChild
              >
                <a href="tel:+919243585890">
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now
                </a>
              </Button>
            </div>

            {/* Map Placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="rounded-3xl overflow-hidden h-[200px] glass-card flex items-center justify-center"
            >
              <div className="text-center">
                <MapPin className="w-10 h-10 text-blue-400 mx-auto mb-3" />
                <p className="text-white/80 font-medium">Delhi, India</p>
                <p className="text-white/50 text-sm">
                  Starting point for all trips
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="glass-card rounded-3xl p-8">
              <h3 className="text-xl font-bold text-white mb-6">
                Quick Inquiry
              </h3>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-400" />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">
                    Message Sent!
                  </h4>
                  <p className="text-white/60">
                    We'll get back to you within 2 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <Input
                      name="name"
                      placeholder="Your Name"
                      value={formState.name}
                      onChange={handleChange}
                      required
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/40 h-12 rounded-xl focus:border-blue-500/50"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      name="email"
                      type="email"
                      placeholder="Email"
                      value={formState.email}
                      onChange={handleChange}
                      required
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/40 h-12 rounded-xl focus:border-blue-500/50"
                    />
                    <Input
                      name="phone"
                      type="tel"
                      placeholder="Phone"
                      value={formState.phone}
                      onChange={handleChange}
                      required
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/40 h-12 rounded-xl focus:border-blue-500/50"
                    />
                  </div>
                  <div>
                    <Textarea
                      name="message"
                      placeholder="Tell us about your travel plans..."
                      value={formState.message}
                      onChange={handleChange}
                      rows={4}
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/40 rounded-xl resize-none focus:border-blue-500/50"
                    />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold py-6 shadow-lg shadow-blue-500/25 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="w-5 h-5" />
                        Send Inquiry
                      </span>
                    )}
                  </Button>
                </form>
              )}

              <p className="text-white/40 text-xs text-center mt-6">
                By submitting, you agree to our terms and privacy policy.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <motion.a
        href="https://wa.me/919243585890?text=Hi! I'm interested in the Manali & Kasol New Year Trip."
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 flex items-center justify-center shadow-lg shadow-green-500/30 transition-colors"
      >
        <MessageCircle className="w-6 h-6 text-white" />
      </motion.a>
    </section>
  );
}
