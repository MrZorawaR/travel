"use client";

import { motion } from "framer-motion";
import { ScrollText, AlertTriangle } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

const termsData = [
  {
    title: "Booking Policy",
    points: [
      "All bookings are non-refundable once confirmed.",
      "Bookings are non-transferable to another person or date.",
      "50% advance payment is required to confirm your seat.",
      "Full payment must be completed 7 days before the trip.",
    ],
  },
  {
    title: "Identification Requirements",
    points: [
      "Valid government-issued ID (Aadhar/Passport/Voter ID) is mandatory.",
      "Same ID must be carried during the entire trip.",
      "Participants below 18 must have parental consent letter.",
    ],
  },
  {
    title: "Changes & Modifications",
    points: [
      "Itinerary may change due to weather conditions or government orders.",
      "Road closures or natural events may require route modifications.",
      "Alternative arrangements will be made in case of unforeseen circumstances.",
      "Agency reserves the right to modify activities for safety reasons.",
    ],
  },
  {
    title: "Safety & Conduct",
    points: [
      "Participants must follow all safety guidelines provided by the trip captain.",
      "Consumption of alcohol/drugs during activities is strictly prohibited.",
      "Any misconduct or violation of rules may result in removal from the trip.",
      "Agency is not responsible for any loss due to personal negligence.",
    ],
  },
  {
    title: "Liability & Disclaimer",
    points: [
      "Participation in adventure activities is at your own risk.",
      "Agency is not liable for accidents, injuries, or health issues during the trip.",
      "Travel insurance is recommended but not mandatory.",
      "Natural calamities, strikes, or political unrest may affect the itinerary.",
    ],
  },
  {
    title: "Cancellation by Agency",
    points: [
      "Trip may be cancelled due to insufficient participants (minimum group size required).",
      "Full refund will be provided in case of agency-initiated cancellation.",
      "Agency reserves the right to cancel or postpone for safety reasons.",
    ],
  },
];

export function Terms() {
  return (
    <section id="terms" className="section-padding relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628] via-[#0d1e35] to-[#0a1628]" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <SectionHeading
          subtitle="Important Information"
          title="Terms & Conditions"
          description="Please read carefully before booking"
        />

        {/* Warning Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 p-4 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-start gap-4"
        >
          <AlertTriangle className="w-6 h-6 text-orange-400 flex-shrink-0 mt-0.5" />
          <p className="text-orange-300/90 text-sm">
            By booking this trip, you agree to all the terms and conditions
            mentioned below. Please read them carefully and reach out if you
            have any questions.
          </p>
        </motion.div>

        {/* Terms Container */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="glass-card rounded-3xl p-6 md:p-8 max-h-[600px] overflow-y-auto"
        >
          <div className="space-y-8">
            {termsData.map((section, sectionIndex) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: sectionIndex * 0.05 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <span className="text-blue-400 font-bold text-sm">
                      {sectionIndex + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    {section.title}
                  </h3>
                </div>

                <ul className="space-y-3 pl-11">
                  {section.points.map((point, pointIndex) => (
                    <li
                      key={pointIndex}
                      className="relative text-white/70 text-sm leading-relaxed"
                    >
                      <span className="absolute -left-4 top-2 w-1.5 h-1.5 rounded-full bg-white/30" />
                      {point}
                    </li>
                  ))}
                </ul>

                {sectionIndex < termsData.length - 1 && (
                  <div className="mt-8 h-px bg-white/10" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-center"
        >
          <p className="text-white/40 text-sm flex items-center justify-center gap-2">
            <ScrollText className="w-4 h-4" />
            Last updated: December 2025
          </p>
        </motion.div>
      </div>
    </section>
  );
}
