import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaYoutube, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import logo from '../assets/images/logo.png';

const Footer = () => {
    return (
        <footer className="bg-primary text-white pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Logo & Description */}
                    <div className="space-y-6">
                        <img src={logo} alt="SouthernSpine" className="h-16 bg-white p-2 rounded" />
                        <p className="text-gray-300 leading-relaxed">
                            SouthernSpine is dedicated to providing advanced chiropractic, physiotherapy, and osteopathy treatments with a personalized focus on spinal health.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-accent flex items-center justify-center hover:scale-110 transition-transform"><FaFacebook /></a>
                            <a href="#" className="w-10 h-10 rounded-full bg-accent flex items-center justify-center hover:scale-110 transition-transform"><FaInstagram /></a>
                            <a href="#" className="w-10 h-10 rounded-full bg-accent flex items-center justify-center hover:scale-110 transition-transform"><FaYoutube /></a>
                        </div>
                    </div>

                    {/* Useful Links */}
                    <div className="space-y-6">
                        <h4 className="text-xl font-bold border-l-4 border-accent pl-3">Useful Links</h4>
                        <ul className="space-y-3">
                            <li><Link to="/about" className="text-gray-300 hover:text-accent transition-colors">About Us</Link></li>
                            <li><Link to="/blogs" className="text-gray-300 hover:text-accent transition-colors">Latest Blogs</Link></li>
                            <li><Link to="/contact" className="text-gray-300 hover:text-accent transition-colors">Contact Us</Link></li>
                            <li><Link to="/services" className="text-gray-300 hover:text-accent transition-colors">Chiropractic Care</Link></li>
                            <li><Link to="/services" className="text-gray-300 hover:text-accent transition-colors">Physiotherapy</Link></li>
                        </ul>
                    </div>

                    {/* Clinic Address */}
                    <div className="space-y-6">
                        <h4 className="text-xl font-bold border-l-4 border-accent pl-3">Clinic Address</h4>
                        <div className="space-y-4">
                            <div className="flex items-start space-x-3 text-gray-300">
                                <FaMapMarkerAlt className="mt-1 text-accent flex-shrink-0" />
                                <span>123, Health Avenue, Spinal City, Medical District</span>
                            </div>
                            <div className="flex items-center space-x-3 text-gray-300">
                                <FaPhoneAlt className="text-accent flex-shrink-0" />
                                <span>+91 98765 43210</span>
                            </div>
                            <div className="flex items-center space-x-3 text-gray-300">
                                <FaEnvelope className="text-accent flex-shrink-0" />
                                <span>info@southernspine.co.in</span>
                            </div>
                        </div>
                    </div>

                    {/* Working Hours */}
                    <div className="space-y-6 text-gray-300">
                        <h4 className="text-xl font-bold border-l-4 border-accent pl-3">Working Hours</h4>
                        <ul className="space-y-2">
                            <li className="flex justify-between"><span>Mon - Sat:</span> <span>9:00 AM - 8:00 PM</span></li>
                            <li className="flex justify-between"><span>Sunday:</span> <span className="text-accent font-bold">Closed</span></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-blue-900 pt-8 text-center text-gray-400 text-sm">
                    <p>© {new Date().getFullYear()} SouthernSpine Hospital. All Rights Reserved. Built with ❤️</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
