import { Printer, BookOpen, BarChart3, Upload, Settings, Database, FileSpreadsheet, Zap } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Printer,
    title: "Thermal Bill Printing",
    description: "Print professional bills directly to thermal printers. Freeze bills, reprint old receipts, and customize invoice templates."
  },
  {
    icon: BookOpen,
    title: "Khata Management",
    description: "Digital ledger for credit customers. Track outstanding payments, credit limits, and payment history with ease."
  },
  {
    icon: BarChart3,
    title: "Sales Reports & Graphs",
    description: "Comprehensive sales analytics with visual graphs. Track daily, monthly, and yearly performance at a glance."
  },
  {
    icon: Upload,
    title: "Product Management",
    description: "Easy product upload and management system. Add, edit, and organize your entire bike spare parts inventory efficiently."
  },
  {
    icon: FileSpreadsheet,
    title: "Excel Bulk Import",
    description: "Import hundreds of products at once using Excel files. Save time with mass product upload functionality."
  },
  {
    icon: Settings,
    title: "Advanced Settings",
    description: "Tax configuration, backup & restore, shortcut keys, receipt customization, license details, and comprehensive settings control."
  },
  {
    icon: Database,
    title: "100% Offline",
    description: "Works completely offline. No internet required. All data stored securely on your local machine for maximum privacy."
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized for speed. Quick billing, instant product search, and rapid checkout process to serve more customers."
  }
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-4xl lg:text-5xl font-semibold text-[#0F5156] mb-6">
            Everything Your Bike Shop Needs
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Purpose-built features specifically designed for bike spare parts retailers. From billing to inventory management.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="space-y-4 p-6 rounded-xl hover:bg-white hover:shadow-xl transition-all duration-300"
              >
                <div className="w-12 h-12 bg-[#0F5156] rounded-lg flex items-center justify-center">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-[#0F5156]">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Feature Highlight */}
        <div className="mt-20 bg-[#0F5156] rounded-2xl p-10 text-center">
          <h3 className="text-3xl font-semibold text-white mb-4">
            Settings Module Includes
          </h3>
          <div className="flex flex-wrap justify-center gap-6 mt-8">
            {['Tax Configuration', 'Backup & Restore', 'Keyboard Shortcuts', 'Print Receipt Settings', 'License Details', 'General Settings'].map((item, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-lg">
                <span className="text-white">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
