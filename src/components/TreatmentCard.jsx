import React from 'react';
import { motion } from 'framer-motion';

const TreatmentCard = ({ treatment }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-lg shadow-sm p-4 border border-gray-100 hover:border-primary transition-colors flex items-center space-x-3"
        >
            <div className="w-8 h-8 bg-blue-50 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-primary text-xs font-bold">{treatment.id}</span>
            </div>
            <h4 className="text-sm font-semibold text-primary">{treatment.title}</h4>
        </motion.div>
    );
};

export default TreatmentCard;
