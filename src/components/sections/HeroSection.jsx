import { Button } from "@/components/ui/button";
import { Download, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "@/components/common/ImageWithFallback";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="pt-32 pb-24 px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8 max-w-xl"
          >
            <div className="inline-block">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#7FD4A8]/20 text-[#0F5156] text-sm font-medium">
                ⚡ 7-Day Free Trial Available
              </span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-semibold text-[#0F5156] leading-tight">
              Complete POS Solution for Bike Spare Parts Business
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed">
              EPOSE is a powerful offline POS system designed specifically for bike spare parts retailers.
              Manage inventory, track sales, print bills, and maintain customer khata - all without internet.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                className="bg-[#7FD4A8] hover:bg-[#6BC496] text-[#0F5156] shadow-none px-8 py-6 text-base transform hover:scale-105 transition-transform"
              >
                <Download className="w-5 h-5 mr-2" />
                Download Free Trial
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-[#0F5156] text-[#0F5156] hover:bg-gray-50 px-8 py-6 text-base transform hover:scale-105 transition-transform"
              >
                View Demo
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>

            {/* Trust Metrics */}
            <div className="flex flex-wrap items-center gap-12 pt-8">
              <div>
                <div className="text-4xl font-semibold text-[#0F5156]">5000+</div>
                <div className="text-sm text-gray-600 mt-1">Active Retailers</div>
              </div>
              <div>
                <div className="text-4xl font-semibold text-[#0F5156]">100%</div>
                <div className="text-sm text-gray-600 mt-1">Offline Support</div>
              </div>
              <div>
                <div className="text-4xl font-semibold text-[#0F5156]">24/7</div>
                <div className="text-sm text-gray-600 mt-1">Assistance</div>
              </div>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative transform lg:rotate-2 lg:scale-105">
              <div className="rounded-xl overflow-hidden shadow-2xl border border-gray-200">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758348609464-770fef766474?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3RvcmN5Y2xlJTIwc3BhcmUlMjBwYXJ0cyUyMHNob3AlMjByZXRhaWx8ZW58MXx8fHwxNzcwMTM3MDYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="EPOSE POS System in Bike Spare Parts Shop"
                  className="w-full h-auto"
                />
              </div>
            </div>

            {/* Feature Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1, type: "spring" }}
              className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6 max-w-xs border border-gray-200"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#7FD4A8] rounded-full flex items-center justify-center">
                  <span className="text-2xl">🖨️</span>
                </div>
                <div>
                  <div className="font-semibold text-[#0F5156]">Thermal Printing</div>
                  <div className="text-sm text-gray-600">Direct bill printing support</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
