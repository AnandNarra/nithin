import React from 'react';
import { motion } from 'framer-motion';

const TreatmentCard = ({ treatment }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10 }}
            viewport={{ once: true }}
            className="group bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300"
        >
            <div className="relative h-48 overflow-hidden">
                <img
                    src={treatment.image}
                    alt={treatment.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
            </div>
            <div className="p-6">
                <h4 className="text-xl font-extrabold text-primary mb-3 group-hover:text-accent transition-colors">
                    {treatment.title}
                </h4>
                <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
                    {treatment.description}
                </p>
                <div className="mt-6 pt-4 border-t border-gray-50 flex justify-between items-center">
                    <span className="text-accent font-bold text-xs uppercase tracking-wider">Specialized Care</span>
                    <button className="text-primary hover:text-accent transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default TreatmentCard;
