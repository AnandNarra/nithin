import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import { testimonials } from '../data/testimonials';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

const TestimonialSlider = () => {
    return (
        <div className="py-10">
            <Swiper
                modules={[Pagination, Autoplay]}
                pagination={{ clickable: true }}
                autoplay={{ delay: 5000 }}
                spaceBetween={30}
                breakpoints={{
                    640: { slidesPerView: 1 },
                    768: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 },
                }}
                className="pb-16"
            >
                {testimonials.map((item) => (
                    <SwiperSlide key={item.id}>
                        <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-50 h-full flex flex-col relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <FaQuoteLeft className="text-6xl text-primary" />
                            </div>

                            <div className="flex text-accent mb-4">
                                {[...Array(item.rating)].map((_, i) => (
                                    <FaStar key={i} className="mr-1" />
                                ))}
                            </div>

                            <p className="text-gray-600 mb-8 italic leading-relaxed flex-grow">
                                "{item.content}"
                            </p>

                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
                                    {item.name.charAt(0)}
                                </div>
                                <div>
                                    <h5 className="font-bold text-primary">{item.name}</h5>
                                    <p className="text-gray-400 text-sm">{item.role}</p>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default TestimonialSlider;
