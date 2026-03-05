import React from 'react';
import { motion } from 'framer-motion';

const SectionTitle = ({ title, subtitle, center = true }) => {
    return (
        <div className={`mb-12 ${center ? 'text-center' : ''}`}>
            <motion.h4
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-accent font-bold uppercase tracking-widest text-sm mb-2"
            >
                {subtitle}
            </motion.h4>
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary leading-tight"
            >
                {title}
            </motion.h2>
            <div className={`mt-4 h-1.5 w-24 bg-accent rounded-full ${center ? 'mx-auto' : ''}`}></div>
        </div>
    );
};

export default SectionTitle;
