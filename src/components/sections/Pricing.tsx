"use client";

import { motion } from "framer-motion";
import { Users, Check, Sparkles, CreditCard, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

const pricingPlans = [
  {
    sharing: "Quad Sharing",
    description: "4 people per room",
    price: 7000,
    icon: Users,
    popular: false,
  },
  {
    sharing: "Triple Sharing",
    description: "3 people per room",
    price: 7500,
    icon: Users,
    popular: true,
  },
  {
    sharing: "Double Sharing",
    description: "2 people per room",
    price: 8000,
    icon: Users,
    popular: false,
  },
];

const includes = [
  "Comfortable transport (Volvo/Semi-sleeper)",
  "5 Nights accommodation",
  "Daily breakfast & dinner",
  "Professional trip captain",
  "All sightseeing as per itinerary",
  "Bonfire & music nights",
];

const paymentPolicy = [
  { icon: CreditCard, text: "50% advance at time of booking" },
  { icon: Calendar, text: "Full payment 7 days before trip" },
];

export function Pricing() {
  return (
    <section id="pricing" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628] via-[#081020] to-[#0a1628]" />

      {/* Decorative */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionHeading
          subtitle="Pricing"
          title="Choose Your Package"
          description="Affordable pricing for an unforgettable experience"
        />

        {/* New Year Special Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30">
            <Sparkles className="w-5 h-5 text-orange-400" />
            <span className="text-orange-300 font-semibold">
              New Year Special Pricing
            </span>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 mb-16"
        >
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.sharing}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={cn(
                "relative rounded-3xl p-8 transition-all duration-300",
                plan.popular
                  ? "bg-gradient-to-b from-blue-500/20 to-cyan-500/10 border-2 border-blue-500/40 scale-105"
                  : "glass-card hover:border-blue-500/30"
              )}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm font-semibold shadow-lg shadow-blue-500/30">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <div
                  className={cn(
                    "w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center",
                    plan.popular ? "bg-blue-500/30" : "bg-white/10"
                  )}
                >
                  <plan.icon
                    className={cn(
                      "w-7 h-7",
                      plan.popular ? "text-blue-300" : "text-white/70"
                    )}
                  />
                </div>
                <h3 className="text-xl font-bold text-white mb-1">
                  {plan.sharing}
                </h3>
                <p className="text-white/50 text-sm">{plan.description}</p>
              </div>

              {/* Price */}
              <div className="text-center mb-6">
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-white/50 text-lg">₹</span>
                  <span
                    className={cn(
                      "text-5xl font-bold",
                      plan.popular ? "text-blue-300" : "text-white"
                    )}
                  >
                    {plan.price.toLocaleString()}
                  </span>
                </div>
                <p className="text-white/40 text-sm mt-1">per person</p>
              </div>

              {/* CTA */}
              <Button
                className={cn(
                  "w-full py-6 font-semibold",
                  plan.popular
                    ? "bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white shadow-lg shadow-blue-500/25"
                    : "bg-white/10 hover:bg-white/20 text-white border border-white/10"
                )}
                asChild
              >
                <a href="#contact">Book Now</a>
              </Button>
            </motion.div>
          ))}
        </motion.div>

        {/* What's Included & Payment Policy */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* What's Included */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-8"
          >
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
                <Check className="w-5 h-5 text-green-400" />
              </div>
              Package Includes
            </h3>
            <ul className="space-y-4">
              {includes.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-green-400" />
                  </div>
                  <span className="text-white/80">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Payment Policy */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-8"
          >
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-blue-400" />
              </div>
              Payment Policy
            </h3>
            <div className="space-y-6">
              {paymentPolicy.map((policy, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/5"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                    <policy.icon className="w-6 h-6 text-blue-400" />
                  </div>
                  <span className="text-white/80">{policy.text}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-2xl bg-orange-500/10 border border-orange-500/20">
              <p className="text-orange-300/80 text-sm">
                <strong className="text-orange-300">Note:</strong> Prices are
                per person and may vary based on season and availability.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
