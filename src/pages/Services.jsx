import React from 'react';
import SectionTitle from '../components/SectionTitle';
import ServiceCard from '../components/ServiceCard';
import { services } from '../data/services';
import { motion } from 'framer-motion';

const Services = () => {
    return (
        <div className="pt-20">
            {/* Page Header */}
            <section className="bg-primary py-20 text-white relative h-80 flex items-center">
                <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center"></div>
                <div className="container mx-auto px-4 text-center relative z-10">
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Our Core Services</h1>
                    <p className="text-gray-300 max-w-2xl mx-auto italic">Comprehensive care tailored to your specific spinal and muscular needs.</p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <SectionTitle
                        subtitle="Expertise & Care"
                        title="Professional Treatment Solutions"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                        {services.map((service, idx) => (
                            <ServiceCard key={idx} service={service} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Deep Dive Section */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="bg-white p-12 rounded-3xl shadow-2xl border-t-8 border-accent"
                        >
                            <h2 className="text-3xl font-extrabold text-primary mb-8 text-center text-balance italic">
                                Combining Global Standards with Personalized Focus
                            </h2>
                            <div className="space-y-8 text-gray-600 leading-relaxed text-lg">
                                <p>
                                    At SouthernSpine, we believe that no two spines are the same. Our treatment philosophy is rooted in the understanding that your physical health is inextricably linked to your lifestyle and personal goals.
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div>
                                        <h4 className="text-primary font-bold mb-4 flex items-center">
                                            <span className="w-2 h-2 bg-accent rounded-full mr-2"></span>
                                            Swedish Chiropractic
                                        </h4>
                                        <p className="text-sm">Focused on metabolic health and spinal alignment for optimal nervous system function.</p>
                                    </div>
                                    <div>
                                        <h4 className="text-primary font-bold mb-4 flex items-center">
                                            <span className="w-2 h-2 bg-accent rounded-full mr-2"></span>
                                            Canadian Osteopathy
                                        </h4>
                                        <p className="text-sm">Holistic structural therapy aimed at improving the body's natural healing abilities.</p>
                                    </div>
                                </div>
                                <p>
                                    Our practitioners use a combination of manual therapy, rehabilitation exercises, and movement education to ensure not just recovery, but long-term resilience.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;
