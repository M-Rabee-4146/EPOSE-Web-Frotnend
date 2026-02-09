import { Download, Key, CheckCircle2, Laptop } from "lucide-react";
import { ImageWithFallback } from "@/components/common/ImageWithFallback";
import { motion } from "framer-motion";

const steps = [
  {
    icon: Download,
    number: "01",
    title: "Download EPOSE",
    description: "Download the EPOSE installer for Windows. Compatible with Windows 7, 8, 10, and 11. Installation takes less than 2 minutes."
  },
  {
    icon: Laptop,
    number: "02",
    title: "Start 7-Day Free Trial",
    description: "Launch EPOSE and explore all features free for 7 days. No limitations, full access to thermal printing, khata, reports, and more."
  },
  {
    icon: Key,
    number: "03",
    title: "Purchase & Get License",
    description: "After trial, purchase your license. Provide your machine code (auto-generated). Receive your unique hardware-locked license key via email."
  },
  {
    icon: CheckCircle2,
    number: "04",
    title: "Activate & Start Billing",
    description: "Enter your license key in EPOSE. Instant activation with offline verification. Start managing your bike spare parts business immediately."
  }
];

export default function ActivationSection() {
  return (
    <section id="activation" className="py-24 px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-4xl lg:text-5xl font-semibold text-[#0F5156] mb-6">
            How EPOSE Activation Works
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Simple 4-step process from download to activation. Hardware-locked security ensures your license stays safe.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                {/* Connector Line - Desktop Only */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gray-200 -ml-6" />
                )}

                <div className="relative space-y-4">
                  <div className="relative inline-block">
                    <div className="w-24 h-24 bg-[#0F5156] rounded-xl flex items-center justify-center">
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#7FD4A8] rounded-full flex items-center justify-center">
                      <span className="text-[#0F5156] text-sm font-semibold">{step.number}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold text-[#0F5156]">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* License Info Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Machine Code Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 border-2 border-gray-200"
          >
            <div className="flex items-center gap-3 mb-6">
              <Laptop className="w-6 h-6 text-[#0F5156]" />
              <span className="text-xl font-semibold text-[#0F5156]">Machine Code</span>
            </div>
            <div className="bg-gray-50 rounded-lg p-6 mb-6 font-mono text-sm text-gray-700 break-all">
              ABC123-DEF456-GHI789-JKL012-MNO345
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Unique identifier generated from your computer's hardware. Share this code when purchasing to receive your hardware-locked license.
            </p>
          </motion.div>

          {/* License Key Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#0F5156] rounded-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <Key className="w-6 h-6 text-[#7FD4A8]" />
              <span className="text-xl font-semibold text-white">Your License Key</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-6">
              <div className="font-mono text-2xl tracking-wider text-white break-all">
                EPOSE-XXXX-XXXX-XXXX-XXXX
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-gray-300 text-sm">
                ✓ Hardware-locked to your machine
              </p>
              <p className="text-gray-300 text-sm">
                ✓ 3 reactivation rights included
              </p>
              <p className="text-gray-300 text-sm">
                ✓ Works completely offline
              </p>
            </div>
          </motion.div>
        </div>

        {/* Reactivation Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-[#7FD4A8]/20 border-2 border-[#7FD4A8] rounded-xl p-8"
        >
          <h3 className="text-xl font-semibold text-[#0F5156] mb-4">About Reactivation Rights</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Your license includes 3 reactivation rights. This means if you:
          </p>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-3">
              <span className="text-[#0F5156] font-bold">•</span>
              <span>Reinstall Windows or format your computer</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#0F5156] font-bold">•</span>
              <span>Upgrade or change your hardware (motherboard, processor, etc.)</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#0F5156] font-bold">•</span>
              <span>Move EPOSE to a different computer</span>
            </li>
          </ul>
          <p className="text-gray-700 leading-relaxed mt-4">
            You can reactivate your license up to 3 times without purchasing again. Contact support for assistance with reactivation.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
