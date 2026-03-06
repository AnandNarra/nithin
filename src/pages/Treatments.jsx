import React from 'react';
import { treatments } from '../data/treatments';
import TreatmentCard from '../components/TreatmentCard';
import SectionTitle from '../components/SectionTitle';
import { motion } from 'framer-motion';

const Treatments = () => {
    return (
        <div className="pt-20">
            {/* Page Header */}
            <section className="bg-primary py-20 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Our Specialized Treatments</h1>
                    <p className="text-gray-300 max-w-2xl mx-auto italic">Explore our wide range of professional treatments for a healthier you.</p>
                </div>
            </section>

            {/* Treatments Grid */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <SectionTitle
                        subtitle="Full Spectrum of Care"
                        title="Spinal & Muscular Recovery Solutions"
                    />
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                    >
                        {treatments.map((treatment) => (
                            <TreatmentCard key={treatment.id} treatment={treatment} />
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Philosophy Section */}
            <section className="py-24 bg-gray-50 border-y border-gray-100">
                <div className="container mx-auto px-4 text-center max-w-3xl">
                    <h2 className="text-2xl md:text-3xl font-extrabold text-primary mb-6">Can't Find What You're Looking For?</h2>
                    <p className="text-gray-600 mb-10 text-lg leading-relaxed">
                        Our expertise extends beyond this list. If you have a specific condition or are experiencing unexplained and persistent pain, please reach out for a consultation.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="tel:+919876543210" className="bg-primary text-white px-10 py-4 rounded-full font-bold hover:bg-opacity-90 transition-all shadow-lg">Call Us Now</a>
                        <a href="/contact" className="bg-white text-primary border-2 border-primary px-10 py-4 rounded-full font-bold hover:bg-gray-50 transition-all">Request Callback</a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Treatments;
