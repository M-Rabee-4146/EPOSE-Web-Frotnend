import { Button } from "@/components/ui/button";
import { Download, FileCheck, Shield, Zap } from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
  {
    icon: Zap,
    title: "Start in Minutes",
    description: "Quick installation and easy setup"
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "Your data stays on your computer"
  },
  {
    icon: FileCheck,
    title: "No Commitments",
    description: "Try all features risk-free"
  }
];

export default function TrialCTASection() {
  return (
    <section className="py-24 px-6 lg:px-8 bg-gradient-to-br from-[#E8F5F1] to-white">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100"
        >
          <div className="grid lg:grid-cols-2">
            {/* Left side - Content */}
            <div className="p-10 lg:p-16 space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <div className="inline-block px-4 py-2 bg-[#7FD4A8]/20 rounded-full mb-6">
                  <span className="text-[#0F5156] font-semibold text-sm">7-Day Free Trial</span>
                </div>
                <h2 className="text-4xl font-semibold text-[#0F5156] mb-4">
                  Try EPOSE Free for 7 Days
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Experience the complete EPOSE POS system with all features unlocked.
                  No credit card required, no hidden charges.
                </p>
              </motion.div>

              <div className="space-y-4">
                {benefits.map((benefit, index) => {
                  const Icon = benefit.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="flex items-start gap-4"
                    >
                      <div className="w-10 h-10 bg-[#7FD4A8] rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-[#0F5156]" />
                      </div>
                      <div>
                        <div className="font-semibold text-[#0F5156] mb-1">{benefit.title}</div>
                        <div className="text-gray-600 text-sm">{benefit.description}</div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="pt-4"
              >
                <Button size="lg" className="bg-[#7FD4A8] hover:bg-[#6BC496] text-[#0F5156] shadow-xl w-full sm:w-auto px-10 py-7 text-lg font-bold transform hover:scale-105 transition-all">
                  <Download className="w-6 h-6 mr-2" />
                  Download Free Trial
                </Button>
                <p className="text-gray-500 text-sm mt-4">
                  For Windows 7, 8, 10, 11 • 45 MB download
                </p>
              </motion.div>
            </div>

            {/* Right side - Visual */}
            <div className="bg-[#0F5156] p-10 lg:p-16 flex items-center justify-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#7FD4A8]/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#7FD4A8]/10 rounded-full blur-3xl -ml-16 -mb-16"></div>

              <div className="relative z-10 space-y-8 text-center">
                <motion.div
                  initial={{ rotate: -20, scale: 0 }}
                  whileInView={{ rotate: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.5 }}
                  className="w-24 h-24 bg-[#7FD4A8] rounded-full flex items-center justify-center mx-auto shadow-2xl"
                >
                  <span className="text-5xl">🎉</span>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="text-white space-y-4"
                >
                  <div className="text-6xl font-black">7 Days</div>
                  <div className="text-2xl text-gray-200">Full Access</div>
                  <div className="text-gray-400 text-base">All features unlocked</div>
                </motion.div>
                <div className="pt-8 space-y-4">
                  {[
                    'Thermal Printing',
                    'Khata Management',
                    'Sales Reports',
                    'Excel Import',
                    'All Settings'
                  ].map((feature, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + idx * 0.1 }}
                      className="flex items-center gap-3 justify-center text-white"
                    >
                      <svg className="w-5 h-5 text-[#7FD4A8]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="font-medium">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
