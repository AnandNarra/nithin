import React from 'react';
import { motion } from 'framer-motion';
import doctorImg from '../assets/images/doctor_new.jpg';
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
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="lg:w-1/3 flex justify-center"
                        >
                            <div className="rounded-3xl overflow-hidden shadow-2xl border-8 border-gray-50 max-w-[350px]">
                                <img src={doctorImg} alt="Dr. Raghupathi Jadhav" className="w-full h-auto object-cover" />
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="lg:w-2/3"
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

            {/* Vision, Mission & Values */}
            <section className="py-16 bg-gray-50 border-y border-gray-100">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Mission */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="bg-white p-6 rounded-[2rem] shadow-lg hover:shadow-xl transition-shadow text-center flex flex-col items-center"
                        >
                            <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mb-4">
                                <svg className="w-8 h-8 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-extrabold text-primary mb-3">Our Mission</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                Our mission is to provide evidence-based, high-quality chiropractic, physiotherapy, and osteopathy care that addresses the physical, mental, and social well-being of our patients.
                            </p>
                        </motion.div>

                        {/* Vision */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white p-6 rounded-[2rem] shadow-lg hover:shadow-xl transition-shadow text-center flex flex-col items-center"
                        >
                            <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mb-4">
                                <svg className="w-8 h-8 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-extrabold text-primary mb-3">Our Vision</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                To be the globally recognized center for excellence in non-surgical spinal care, empowering individuals to live pain-free lives through innovative and personalized health solutions.
                            </p>
                        </motion.div>

                        {/* Values */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white p-6 rounded-[2rem] shadow-lg hover:shadow-xl transition-shadow text-center flex flex-col items-center"
                        >
                            <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mb-4">
                                <svg className="w-8 h-8 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.539-1.118l1.519-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.382-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-extrabold text-primary mb-3">Our Values</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                Integrity, Compassion, Innovation, and Excellence are the core values that guide our every decision and action in providing the best patient care.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-16 bg-white">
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
