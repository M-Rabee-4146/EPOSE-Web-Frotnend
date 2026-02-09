import { motion } from "framer-motion";
import { Users, Target, Shield, Zap, Heart, Award } from "lucide-react";

export default function About() {
    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="py-24 px-6 lg:px-8 bg-[#0F5156] text-white">
                <div className="max-w-7xl mx-auto text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl lg:text-7xl font-bold mb-8"
                    >
                        Empowering Bike Shops <br className="hidden lg:block" /> with Modern Technology
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
                    >
                        We're on a mission to simplify operations for thousands of retailers in the
                        bike spare parts industry with an easy-to-use, powerful, and secure POS system.
                    </motion.p>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-3 gap-12 text-center">
                        {[
                            { label: "Active Retailers", value: "5,000+", icon: Users },
                            { label: "Bills Generated", value: "50 Lac+", icon: Zap },
                            { label: "States Covered", value: "15+", icon: Target }
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="p-8 rounded-2xl bg-gray-50 border border-gray-100"
                            >
                                <stat.icon className="w-12 h-12 text-[#7FD4A8] mx-auto mb-4" />
                                <div className="text-4xl font-bold text-[#0F5156] mb-2">{stat.value}</div>
                                <div className="text-gray-600 font-medium">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-24 px-6 lg:px-8 bg-[#F8F9FA]">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <h2 className="text-4xl font-bold text-[#0F5156]">Our Story</h2>
                            <p className="text-gray-700 text-lg leading-relaxed">
                                EPOSE was born out of a simple observation: bike spare parts retailers were
                                struggling with complex, expensive, and often unreliable software. Many
                                were still stuck with traditional paper-based khata books and manual billing.
                            </p>
                            <p className="text-gray-700 text-lg leading-relaxed">
                                We decided to build something different. A POS system that works completely
                                offline, is locked to hardware for security, and is specifically designed
                                for the unique needs of this industry—like rapid billing, credit management,
                                and easy inventory tracking.
                            </p>
                            <div className="flex gap-4 pt-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-10 h-10 bg-[#7FD4A8] rounded-full flex items-center justify-center">
                                        <Heart className="w-5 h-5 text-[#0F5156]" />
                                    </div>
                                    <span className="font-semibold text-[#0F5156]">Made with Passion</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-10 h-10 bg-[#7FD4A8] rounded-full flex items-center justify-center">
                                        <Award className="w-5 h-5 text-[#0F5156]" />
                                    </div>
                                    <span className="font-semibold text-[#0F5156]">Industry Proven</span>
                                </div>
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="aspect-video bg-[#0F5156] rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center p-12">
                                <div className="text-white text-center">
                                    <div className="text-6xl mb-4">🏍️</div>
                                    <div className="text-2xl font-bold">Trusted by Bike Shops</div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-24 px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-[#0F5156] mb-4">Our Values</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                            The core principles that guide everything we build at EPOSE.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Simplicity First",
                                desc: "We believe software should be as easy to use as a calculator. No complex training required.",
                                icon: Shield
                            },
                            {
                                title: "Maximum Security",
                                desc: "Your business data is yours. We ensure it stays offline and secure from unauthorized access.",
                                icon: Shield
                            },
                            {
                                title: "Reliable Support",
                                desc: "We're here when you need us. Our dedicated team ensures your business never stops.",
                                icon: Shield
                            }
                        ].map((value, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="p-8 rounded-2xl border border-gray-100 bg-gray-50 text-center"
                            >
                                <div className="w-16 h-16 bg-[#0F5156] rounded-xl flex items-center justify-center mx-auto mb-6">
                                    <value.icon className="w-8 h-8 text-[#7FD4A8]" />
                                </div>
                                <h3 className="text-xl font-bold text-[#0F5156] mb-4">{value.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{value.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
