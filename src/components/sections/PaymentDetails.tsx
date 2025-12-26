"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Building2, Smartphone, Copy, Check, CreditCard } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";

const paymentMethods = [
  {
    id: "bank",
    title: "Bank Transfer",
    icon: Building2,
    color: "blue",
    details: [
      { label: "Bank Name", value: "INDUSIND BANK" },
      { label: "Account Number", value: "100238204567", copyable: true },
      { label: "IFSC Code", value: "INDB0000878", copyable: true },
      { label: "Account Holder", value: "Trippanther Tour & Travels" },
    ],
  },
  {
    id: "upi",
    title: "UPI Payment",
    icon: Smartphone,
    color: "purple",
    details: [
      { label: "UPI ID", value: "trippanther@axl", copyable: true },
      { label: "Scan & Pay", value: "Use any UPI app" },
    ],
  },
];

export function PaymentDetails() {
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  const handleCopy = async (value: string, id: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedItem(id);
      setTimeout(() => setCopiedItem(null), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <section className="section-padding relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628] via-[#0d1e35] to-[#0a1628]" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <SectionHeading
          subtitle="Payment"
          title="Payment Details"
          description="Secure payment options for your convenience"
        />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8"
        >
          {paymentMethods.map((method, index) => {
            const Icon = method.icon;
            const colorClasses =
              method.color === "blue"
                ? {
                    bg: "bg-blue-500/20",
                    border: "border-blue-500/30",
                    text: "text-blue-400",
                    gradient: "from-blue-500/20 to-cyan-500/10",
                  }
                : {
                    bg: "bg-purple-500/20",
                    border: "border-purple-500/30",
                    text: "text-purple-400",
                    gradient: "from-purple-500/20 to-pink-500/10",
                  };

            return (
              <motion.div
                key={method.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`glass-card rounded-3xl p-8 hover:border-${method.color}-500/30 transition-all duration-300`}
              >
                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                  <div
                    className={`w-14 h-14 rounded-2xl ${colorClasses.bg} ${colorClasses.border} border flex items-center justify-center`}
                  >
                    <Icon className={`w-7 h-7 ${colorClasses.text}`} />
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    {method.title}
                  </h3>
                </div>

                {/* Details */}
                <div className="space-y-4">
                  {method.details.map((detail, detailIndex) => {
                    const copyId = `${method.id}-${detailIndex}`;
                    return (
                      <div
                        key={detailIndex}
                        className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                      >
                        <div>
                          <p className="text-white/40 text-xs mb-1">
                            {detail.label}
                          </p>
                          <p className="text-white font-medium">
                            {detail.value}
                          </p>
                        </div>
                        {detail.copyable && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-9 w-9 text-white/40 hover:text-white hover:bg-white/10"
                            onClick={() => handleCopy(detail.value, copyId)}
                          >
                            {copiedItem === copyId ? (
                              <Check className="w-4 h-4 text-green-400" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </Button>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* UPI QR Note */}
                {method.id === "upi" && (
                  <div className="mt-6 p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 text-center">
                    <CreditCard className="w-8 h-8 mx-auto mb-2 text-purple-400" />
                    <p className="text-purple-300 text-sm">
                      Pay using GPay, PhonePe, Paytm, or any UPI app
                    </p>
                  </div>
                )}
              </motion.div>
            );
          })}
        </motion.div>

        {/* Security Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-center"
        >
          <p className="text-white/40 text-sm flex items-center justify-center gap-2">
            <Check className="w-4 h-4 text-green-400" />
            All payments are secure and encrypted
          </p>
        </motion.div>
      </div>
    </section>
  );
}
