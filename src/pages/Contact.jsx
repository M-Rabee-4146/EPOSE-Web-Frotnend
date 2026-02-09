import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Contact() {
    const contactInfo = [
        {
            icon: Phone,
            title: "Call Us",
            details: "+91 98765 43210",
            subtext: "Mon-Sat, 10am-7pm",
            color: "text-blue-600 bg-blue-50"
        },
        {
            icon: Mail,
            title: "Email Us",
            details: "support@epose.in",
            subtext: "24/7 online support",
            color: "text-purple-600 bg-purple-50"
        },
        {
            icon: MapPin,
            title: "Visit Us",
            details: "Hassan Autos, Main Market",
            subtext: "Indore, Madhya Pradesh",
            color: "text-green-600 bg-green-50"
        }
    ];

    return (
        <div className="pt-20">
            {/* Header */}
            <section className="py-20 px-6 lg:px-8 bg-[#0F5156] text-white">
                <div className="max-w-7xl mx-auto text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl lg:text-6xl font-bold mb-6"
                    >
                        Get in Touch
                    </motion.h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                        Have questions about EPOSE? Our team is here to help you with installation,
                        licensing, or any technical queries.
                    </p>
                </div>
            </section>

            {/* Contact Content */}
            <section className="py-24 px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-3 gap-12">
                        {/* Contact Form */}
                        <div className="lg:col-span-2 space-y-8">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="bg-gray-50 rounded-3xl p-8 lg:p-12 border border-gray-100"
                            >
                                <div className="flex items-center gap-3 mb-8">
                                    <MessageSquare className="w-6 h-6 text-[#0F5156]" />
                                    <h2 className="text-2xl font-bold text-[#0F5156]">Send us a Message</h2>
                                </div>
                                <form className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-700">Full Name</label>
                                        <input
                                            type="text"
                                            placeholder="John Doe"
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#7FD4A8] focus:ring-2 focus:ring-[#7FD4A8]/20 outline-none transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-700">Email Address</label>
                                        <input
                                            type="email"
                                            placeholder="john@example.com"
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#7FD4A8] focus:ring-2 focus:ring-[#7FD4A8]/20 outline-none transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-sm font-semibold text-gray-700">Subject</label>
                                        <input
                                            type="text"
                                            placeholder="How can we help?"
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#7FD4A8] focus:ring-2 focus:ring-[#7FD4A8]/20 outline-none transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-sm font-semibold text-gray-700">Message</label>
                                        <textarea
                                            rows="5"
                                            placeholder="Tell us more about your query..."
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#7FD4A8] focus:ring-2 focus:ring-[#7FD4A8]/20 outline-none transition-all resize-none"
                                        ></textarea>
                                    </div>
                                    <div className="md:col-span-2 pt-4">
                                        <Button size="lg" className="bg-[#0F5156] text-white hover:bg-[#0A3D41] w-full py-7 text-lg font-bold">
                                            <Send className="w-5 h-5 mr-2" />
                                            Send Message
                                        </Button>
                                    </div>
                                </form>
                            </motion.div>
                        </div>

                        {/* Contact Info Sidebar */}
                        <div className="space-y-8">
                            {contactInfo.map((info, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-start gap-5"
                                >
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${info.color}`}>
                                        <info.icon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500 font-medium mb-1">{info.title}</div>
                                        <div className="text-lg font-bold text-[#0F5156] mb-1">{info.details}</div>
                                        <div className="text-xs text-gray-400">{info.subtext}</div>
                                    </div>
                                </motion.div>
                            ))}

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4 }}
                                className="bg-[#7FD4A8]/10 rounded-2xl p-8 border border-[#7FD4A8]/20"
                            >
                                <div className="flex items-center gap-2 mb-4 text-[#0F5156]">
                                    <Clock className="w-5 h-5 font-bold" />
                                    <span className="font-bold">Support Hours</span>
                                </div>
                                <div className="space-y-3 text-sm text-gray-700">
                                    <div className="flex justify-between">
                                        <span>Monday - Friday</span>
                                        <span className="font-semibold">10:00 - 19:00</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Saturday</span>
                                        <span className="font-semibold">10:00 - 17:00</span>
                                    </div>
                                    <div className="flex justify-between text-red-500">
                                        <span>Sunday</span>
                                        <span className="font-semibold">Closed</span>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section Placeholder */}
            <section className="h-96 w-full bg-gray-200 relative grayscale hover:grayscale-0 transition-all duration-500">
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white px-8 py-4 rounded-full shadow-2xl flex items-center gap-3">
                        <MapPin className="text-red-500 w-6 h-6" />
                        <span className="font-bold text-[#0F5156]">Visit Our Experience Center</span>
                    </div>
                </div>
            </section>
        </div>
    );
}
