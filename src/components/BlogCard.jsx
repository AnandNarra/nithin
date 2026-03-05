import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaCalendarAlt, FaChevronRight } from 'react-icons/fa';

const BlogCard = ({ blog }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col h-full hover:shadow-md transition-shadow"
        >
            <div className="flex items-center text-gray-400 text-[10px] uppercase font-bold tracking-wider mb-3">
                <span>{blog.date}</span>
                <span className="mx-2 text-accent">•</span>
                <span>{blog.category}</span>
            </div>
            <h3 className="text-lg font-bold text-primary mb-3 leading-tight">
                {blog.title}
            </h3>
            <p className="text-gray-600 text-sm mb-6 flex-grow">
                {blog.excerpt}
            </p>
            <Link
                to={`/blogs/${blog.id}`}
                className="text-primary font-bold text-xs hover:text-accent flex items-center"
            >
                Read More <FaChevronRight className="ml-1 text-[8px]" />
            </Link>
        </motion.div>
    );
};

export default BlogCard;
