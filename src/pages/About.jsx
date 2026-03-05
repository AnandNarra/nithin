import React from 'react';
import { motion } from 'framer-motion';
import doctorImg from '../assets/images/doctor.png';
import SectionTitle from '../components/SectionTitle';

const About = () => {
    const cards = [
        { title: "Personalized Health Care", content: "Tailored treatment plans designed specifically for your spine and overall wellness." },
        { title: "Advanced Techniques", content: "Utilizing the latest Swedish and Canadian methods for superior recovery results." },
        { title: "Long-Term Health", content: "Focusing on preventive care and sustainable health improvements beyond immediate relief." }
    ];

    const profileData = [
        { label: "Master of Chiropractic", detail: "Metabolic and Spinal Health (Sweden)" },
        { label: "D.O. in Osteopathy", detail: "Canadian College of Osteopathy (Canada)" },
        { label: "Fascial Distortion Model", detail: "Typaldos Manual Therapy (Germany)" },
        { label: "Bachelor of Physiotherapy", detail: "Registered Practitioner" }
    ];

    return (
        <div className="pt-20">
            {/* Page Header */}
            <section className="bg-primary py-20 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-4">About SouthernSpine</h1>
                    <p className="text-gray-300 max-w-2xl mx-auto italic">Leading the way in spinal excellence and non-surgical care.</p>
                </div>
            </section>

            {/* Doctor Profile */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="lg:w-1/2"
                        >
                            <div className="rounded-3xl overflow-hidden shadow-2xl border-8 border-gray-50">
                                <img src={doctorImg} alt="Dr. Raghupathi Jadhav" className="w-full" />
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="lg:w-1/2"
                        >
                            <h2 className="text-3xl font-extrabold text-primary mb-2">Dr. Raghupathi Jadhav</h2>
                            <p className="text-accent font-bold mb-6 text-lg">Senior Spine Consultant & Specialist</p>

                            <div className="space-y-6 mb-8">
                                {profileData.map((item, idx) => (
                                    <div key={idx} className="bg-gray-50 p-4 rounded-xl border-l-4 border-primary shadow-sm hover:shadow-md transition-shadow">
                                        <p className="text-primary font-bold">{item.label}</p>
                                        <p className="text-gray-600 text-sm">{item.detail}</p>
                                    </div>
                                ))}
                            </div>

                            <p className="text-gray-600 mb-8 leading-relaxed">
                                Dr. Raghupathi Jadhav is a highly accomplished specialist with extensive international training in advanced spinal therapies. His multifaceted expertise allows for a comprehensive approach to patient care, moving beyond mere symptom management to identifying and addressing root causes.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="bg-white p-10 rounded-3xl shadow-xl"
                        >
                            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary text-3xl mb-6 font-bold">V</div>
                            <h3 className="text-2xl font-extrabold text-primary mb-4">Our Vision</h3>
                            <p className="text-gray-600 leading-relaxed italic">
                                "To be the globally recognized center for excellence in non-surgical spinal care, empowering individuals to live pain-free lives through innovative and personalized health solutions."
                            </p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="bg-white p-10 rounded-3xl shadow-xl"
                        >
                            <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center text-accent text-3xl mb-6 font-bold">M</div>
                            <h3 className="text-2xl font-extrabold text-primary mb-4">Our Mission</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Our mission is to provide evidence-based, high-quality chiropractic, physiotherapy, and osteopathy care that addresses the physical, mental, and social well-being of our patients.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 text-center">
                    <SectionTitle subtitle="Differentiators" title="Why Choose SouthernSpine" />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {cards.map((card, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -10 }}
                                className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 group"
                            >
                                <div className="w-12 h-12 bg-primary rounded-full mx-auto mb-6 flex items-center justify-center text-white font-bold group-hover:bg-accent transition-colors">
                                    {idx + 1}
                                </div>
                                <h4 className="text-xl font-bold text-primary mb-4">{card.title}</h4>
                                <p className="text-gray-500 leading-relaxed">{card.content}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
