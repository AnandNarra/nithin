import React from 'react';
import HeroCarousel from '../components/HeroCarousel';
import SectionTitle from '../components/SectionTitle';
import ServiceCard from '../components/ServiceCard';
import TreatmentCard from '../components/TreatmentCard';
import TestimonialSlider from '../components/TestimonialSlider';
import AppointmentForm from '../components/AppointmentForm';
import BlogCard from '../components/BlogCard';
import { services } from '../data/services';
import { treatments } from '../data/treatments';
import { blogs } from '../data/blogs';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import doctorImg from '../assets/images/doctor_new.jpg';

const Home = () => {
    return (
        <div>
            {/* Hero Section */}
            <section className="relative">
                <HeroCarousel />
            </section>

            {/* About Preview Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="lg:w-1/3 flex justify-center"
                        >
                            <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-100 max-w-[320px]">
                                <img src={doctorImg} alt="Dr. Raghupathi Jadhav" className="w-full h-auto object-cover" />
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="lg:w-2/3"
                        >
                            <SectionTitle
                                subtitle="Welcome to SouthernSpine"
                                title="Spinal Health Specialists"
                                center={false}
                            />
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                SouthernSpine is a premier healthcare facility specializing in the diagnosis and non-surgical treatment of spinal disorders. Led by Dr. Raghupathi Jadhav, we combine international expertise with personalized care.
                            </p>
                            <Link to="/about" className="text-primary font-bold hover:underline">
                                Read our story →
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-4">
                    <SectionTitle subtitle="Our Expertise" title="Main Services" />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map(s => (
                            <ServiceCard key={s.id} service={s} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Treatments Grid */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <SectionTitle subtitle="What we treat" title="Treatments" />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {treatments.map(t => (
                            <TreatmentCard key={t.id} treatment={t} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Appointment Section */}
            <section className="py-16 bg-primary text-white">
                <div className="container mx-auto px-4 text-center max-w-2xl">
                    <h2 className="text-3xl font-bold mb-4">Book Your Appointment</h2>
                    <p className="text-blue-100 mb-8 text-sm">Take the first step towards a pain-free life.</p>
                    <div className="bg-white rounded-xl p-8 text-left text-gray-800 shadow-sm">
                        <AppointmentForm />
                    </div>
                </div>
            </section>

            {/* Latest Blogs */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <SectionTitle subtitle="Health Blog" title="Latest News" />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogs.map(b => (
                            <BlogCard key={b.id} blog={b} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

// Simple icon for contact info
const FaPhoneAlt = () => (
    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M497.39 361.8l-112-48a24 24 0 00-28 6.9l-49.6 60.1c-74.1-39.2-134.5-99.7-173.6-173.8l60.1-49.6a24 24 0 006.9-28l-48-112A24.16 24.16 0 00129.22 4h-95.3L27.6 4.1C12.3 5.4 0 18.2 0 33.5 0 279 233 512 512 512c15.3 0 28.2-12.3 29.4-27.6l.1-6.3v-95.3a24.16 24.16 0 00-24.12-20.91z"></path></svg>
);

export default Home;
