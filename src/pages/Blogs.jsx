import React from 'react';
import { blogs } from '../data/blogs';
import BlogCard from '../components/BlogCard';
import SectionTitle from '../components/SectionTitle';

const Blogs = () => {
    return (
        <div className="pt-20">
            {/* Header */}
            <section className="bg-primary py-16 text-white text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl font-extrabold mb-4">Spine & Health Blog</h1>
                    <p className="text-blue-100 max-w-xl mx-auto italic">Latest insights, tips, and news from our team of specialists.</p>
                </div>
            </section>

            {/* Blog Grid */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <SectionTitle subtitle="Health Education" title="Deep Dives & Quick Tips" />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {blogs.map((blog) => (
                            <BlogCard key={blog.id} blog={blog} />
                        ))}
                        {/* Extended list simulation */}
                        {[1, 2, 3].map((i) => (
                            <BlogCard
                                key={`extra-${i}`}
                                blog={{ ...blogs[0], id: `extra-${i}`, title: `${blogs[0].title} - Part ${i + 1}` }}
                            />
                        ))}
                    </div>

                    {/* Pagination Dummy */}
                    <div className="mt-16 flex justify-center space-x-2">
                        {[1, 2, 3].map(n => (
                            <button key={n} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${n === 1 ? 'bg-primary text-white' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'} transition-colors`}>
                                {n}
                            </button>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Blogs;
