import React from 'react';
import SectionTitle from '../components/SectionTitle';
import AppointmentForm from '../components/AppointmentForm';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Contact = () => {
    const contactInfo = [
        { icon: FaPhoneAlt, label: "Consultation Phone", value: "+91 98765 43210" },
        { icon: FaEnvelope, label: "Email Address", value: "info@southernspine.co.in" },
        { icon: FaMapMarkerAlt, label: "Clinic Location", value: "123, Health Avenue, Spinal City, Medical District" },
        { icon: FaClock, label: "Working Hours", value: "Mon - Sat: 9:00 AM - 8:00 PM" }
    ];

    return (
        <div className="pt-20">
            {/* Header */}
            <section className="bg-primary py-16 text-white text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl font-extrabold mb-4 font-sans">Contact Us</h1>
                    <p className="text-blue-100 max-w-xl mx-auto">We're here to help. Reach out to book your consultation or ask any questions.</p>
                </div>
            </section>

            {/* Contact Content */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-20">
                        {/* Left Side: Info */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="lg:w-1/2 space-y-12"
                        >
                            <SectionTitle subtitle="Get in Touch" title="Our Contact Details" center={false} />

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                {contactInfo.map((info, idx) => {
                                    const Icon = info.icon;
                                    return (
                                        <div key={idx} className="flex items-start space-x-4">
                                            <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent text-xl flex-shrink-0">
                                                <Icon />
                                            </div>
                                            <div>
                                                <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">{info.label}</p>
                                                <p className="text-primary font-bold text-lg">{info.value}</p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Map Placeholder */}
                            <div className="w-full h-80 bg-gray-100 rounded-3xl overflow-hidden relative shadow-inner">
                                <div className="absolute inset-0 flex items-center justify-center opacity-30">
                                    <FaMapMarkerAlt className="text-4xl text-primary" />
                                    <span className="ml-2 font-bold text-primary">Map View is active here.</span>
                                </div>
                                {/* Normally an iframe would go here */}
                                <div className="absolute inset-0 bg-blue-500/5 animate-pulse"></div>
                            </div>
                        </motion.div>

                        {/* Right Side: Form */}
                        <div className="lg:w-1/2">
                            <AppointmentForm />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
