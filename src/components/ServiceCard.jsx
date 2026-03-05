import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

const ServiceCard = ({ service }) => {
    const Icon = service.icon;

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl shadow-sm border border-gray-100 h-full flex flex-col items-center text-center p-8 transition-shadow hover:shadow-md"
        >
            <div className="mb-6 text-primary text-4xl">
                <Icon />
            </div>
            <h3 className="text-xl font-bold text-primary mb-3">{service.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
        </motion.div>
    );
};

export default ServiceCard;
