import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const HeroCarousel = () => {
    const slides = [
        {
            id: 1,
            image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=2000',
            title: "Your Spine Deserves",
            subtitle: "Southern Spine's Care",
            description: "Advanced non-surgical treatments for back pain, neck pain, and joint health."
        },
        {
            id: 2,
            image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=2000',
            title: "Modern Physiotherapy",
            subtitle: "Recover Faster, Move Better",
            description: "Personalized rehabilitation programs tailored to your specific needs and goals."
        },
        {
            id: 3,
            image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2000',
            title: "Expert Chiropractic Care",
            subtitle: "Align Your Health",
            description: "Gentle spinal adjustments to restore function and alleviate discomfort."
        }
    ];

    return (
        <div className="h-[80vh] w-full overflow-hidden relative">
            <Swiper
                modules={[Navigation, Pagination, Autoplay, EffectFade]}
                effect="fade"
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                loop={true}
                className="h-full w-full"
            >
                {slides.map((slide) => (
                    <SwiperSlide key={slide.id}>
                        <div className="relative h-full w-full">
                            <div
                                className="absolute inset-0 bg-cover bg-center"
                                style={{ backgroundImage: `url(${slide.image})` }}
                            >
                                <div className="absolute inset-0 bg-black/40"></div>
                            </div>

                            <div className="absolute inset-0 flex items-center justify-center text-center px-4">
                                <div className="max-w-3xl">
                                    <motion.h4
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ duration: 0.5 }}
                                        className="text-accent font-bold uppercase tracking-widest mb-3 text-sm"
                                    >
                                        {slide.title}
                                    </motion.h4>
                                    <motion.h1
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: 0.2 }}
                                        className="text-white text-4xl md:text-6xl font-bold mb-4"
                                    >
                                        {slide.subtitle}
                                    </motion.h1>
                                    <motion.p
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ duration: 0.5, delay: 0.4 }}
                                        className="text-gray-100 text-base md:text-lg mb-8 max-w-xl mx-auto"
                                    >
                                        {slide.description}
                                    </motion.p>
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ duration: 0.5, delay: 0.6 }}
                                        className="flex flex-col sm:flex-row gap-4 justify-center"
                                    >
                                        <Link to="/contact" className="bg-accent text-white px-8 py-3 rounded-md font-bold text-base hover:bg-opacity-90 transition-all shadow-sm">
                                            Book Appointment
                                        </Link>
                                        <Link to="/about" className="bg-white/20 backdrop-blur-sm text-white border border-white/40 px-8 py-3 rounded-md font-bold text-base hover:bg-white/30 transition-all">
                                            Learn More
                                        </Link>
                                    </motion.div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default HeroCarousel;
