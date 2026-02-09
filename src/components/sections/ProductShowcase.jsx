import { ImageWithFallback } from "@/components/common/ImageWithFallback";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function ProductShowcase() {
  return (
    <section className="py-24 px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-4xl lg:text-5xl font-semibold text-[#0F5156] mb-6">
            See EPOSE in Action
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Watch how EPOSE simplifies daily operations in bike spare parts shops. From billing to inventory management.
          </p>
        </motion.div>

        {/* Feature 1 - Bill & Print */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-32"
        >
          <div className="bg-[#E8F5F1] rounded-3xl p-8 lg:p-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-block px-4 py-2 bg-white rounded-full">
                  <span className="text-[#0F5156] font-semibold text-sm">Billing Made Simple</span>
                </div>
                <h3 className="text-4xl font-semibold text-[#0F5156]">
                  Quick Billing & Instant Thermal Printing
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  Create bills in seconds with our intuitive interface. Add products with barcode scanning
                  or quick search. Print instantly to thermal printers or save for later. Bill freeze feature
                  lets you hold transactions and resume anytime.
                </p>
                <ul className="space-y-3">
                  {[
                    "Barcode scanning support for quick product addition",
                    "Customizable bill format with your shop logo and details",
                    "Reprint any old bill anytime with full details"
                  ].map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      className="flex items-start gap-3 text-gray-700"
                    >
                      <div className="w-6 h-6 bg-[#7FD4A8] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <svg className="w-4 h-4 text-[#0F5156]" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
                <Button size="lg" variant="outline" className="border-2 border-[#0F5156] text-[#0F5156] hover:bg-gray-50 transform hover:scale-105 transition-transform">
                  <Play className="w-5 h-5 mr-2" />
                  Watch Demo Video
                </Button>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border-4 border-white">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1654263736203-a289f57c0d82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnZvaWNlJTIwcmVjZWlwdCUyMGJpbGxpbmclMjBzb2Z0d2FyZXxlbnwxfHx8fDE3NzAxMzc5NDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="EPOSE Billing Interface"
                    className="w-full h-auto"
                  />
                </div>
                {/* Floating badge */}
                <motion.div
                  initial={{ rotate: -10, scale: 0 }}
                  whileInView={{ rotate: 0, scale: 1 }}
                  transition={{ type: "spring", delay: 0.5 }}
                  className="absolute -bottom-6 -right-6 bg-[#0F5156] text-white px-6 py-4 rounded-xl shadow-xl"
                >
                  <div className="text-3xl font-bold">3sec</div>
                  <div className="text-sm text-gray-300">Avg. billing time</div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Feature 2 - Khata Management */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-32"
        >
          <div className="bg-[#F8F9FA] rounded-3xl p-8 lg:p-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="order-2 lg:order-1 relative"
              >
                <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border-4 border-white">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1558092535-648ec3c50158?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnZlbnRvcnklMjBtYW5hZ2VtZW50JTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3MDEzNzk0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="EPOSE Khata Management"
                    className="w-full h-auto"
                  />
                </div>
              </motion.div>
              <div className="order-1 lg:order-2 space-y-6">
                <div className="inline-block px-4 py-2 bg-white rounded-full">
                  <span className="text-[#0F5156] font-semibold text-sm">Credit Management</span>
                </div>
                <h3 className="text-4xl font-semibold text-[#0F5156]">
                  Digital Khata for Credit Customers
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  Say goodbye to paper khata books. Track all credit customers digitally with complete
                  payment history, outstanding amounts, and due dates. Generate customer-wise khata reports
                  instantly and never lose track of pending payments.
                </p>
                <ul className="space-y-3">
                  {[
                    "Complete transaction history for each customer",
                    "Set credit limits and get alerts on exceeding limits",
                    "WhatsApp reminders for pending payments (coming soon)"
                  ].map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      className="flex items-start gap-3 text-gray-700"
                    >
                      <div className="w-6 h-6 bg-[#7FD4A8] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <svg className="w-4 h-4 text-[#0F5156]" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Feature 3 - Reports & Analytics */}
        <div>
          <div className="bg-[#E8F5F1] rounded-3xl p-8 lg:p-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-block px-4 py-2 bg-white rounded-full">
                  <span className="text-[#0F5156] font-semibold text-sm">Business Intelligence</span>
                </div>
                <h3 className="text-4xl font-semibold text-[#0F5156]">
                  Sales Reports with Visual Graphs
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  Understand your business performance with comprehensive sales analytics. Beautiful graphs
                  and charts show daily, monthly, and yearly trends. Identify top-selling products, peak sales
                  hours, and profit margins at a glance.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-gray-700">
                    <div className="w-6 h-6 bg-[#7FD4A8] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-[#0F5156]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span>Product-wise sales analysis and profit tracking</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700">
                    <div className="w-6 h-6 bg-[#7FD4A8] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-[#0F5156]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span>Stock alerts for low inventory items</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700">
                    <div className="w-6 h-6 bg-[#7FD4A8] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-[#0F5156]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span>Export reports to Excel for further analysis</span>
                  </li>
                </ul>
              </div>
              <div className="relative">
                <div className="bg-white rounded-2xl shadow-2xl p-6 border-4 border-white">
                  {/* Mock graph representation */}
                  <div className="space-y-4">
                    <div className="flex items-end gap-2 h-48">
                      <div className="flex-1 bg-[#0F5156] rounded-t-lg" style={{ height: '45%' }}></div>
                      <div className="flex-1 bg-[#0F5156] rounded-t-lg" style={{ height: '60%' }}></div>
                      <div className="flex-1 bg-[#0F5156] rounded-t-lg" style={{ height: '75%' }}></div>
                      <div className="flex-1 bg-[#7FD4A8] rounded-t-lg" style={{ height: '90%' }}></div>
                      <div className="flex-1 bg-[#0F5156] rounded-t-lg" style={{ height: '70%' }}></div>
                      <div className="flex-1 bg-[#0F5156] rounded-t-lg" style={{ height: '55%' }}></div>
                      <div className="flex-1 bg-[#0F5156] rounded-t-lg" style={{ height: '80%' }}></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Mon</span>
                      <span>Tue</span>
                      <span>Wed</span>
                      <span>Thu</span>
                      <span>Fri</span>
                      <span>Sat</span>
                      <span>Sun</span>
                    </div>
                    <div className="pt-4 border-t border-gray-200 grid grid-cols-3 gap-4">
                      <div>
                        <div className="text-2xl font-bold text-[#0F5156]">₹1.2L</div>
                        <div className="text-xs text-gray-600">Weekly Sales</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-[#0F5156]">243</div>
                        <div className="text-xs text-gray-600">Bills</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-[#7FD4A8]">+12%</div>
                        <div className="text-xs text-gray-600">Growth</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
