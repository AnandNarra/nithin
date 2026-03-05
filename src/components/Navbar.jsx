import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaChevronDown } from 'react-icons/fa';
import logo from '../assets/images/logo.png';
import { services } from '../data/services';
import { treatments } from '../data/treatments';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
        setActiveDropdown(null);
    }, [location]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        {
            name: 'Our Services',
            path: '/services',
            dropdown: services.map(s => ({ name: s.title, path: `/services` }))
        },
        {
            name: 'Treatments',
            path: '/treatments',
            dropdown: treatments.map(t => ({ name: t.title, path: `/treatments` }))
        },
        { name: 'Blogs', path: '/blogs' },
        { name: 'Contact', path: '/contact' },
    ];

    const dropdownVariants = {
        hidden: { opacity: 0, y: 10, display: 'none' },
        visible: { opacity: 1, y: 0, display: 'block' }
    };

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'}`}>
            <div className="container mx-auto px-4 flex justify-between items-center">
                <Link to="/" className="flex items-center">
                    <img src={logo} alt="SouthernSpine" className="h-12 md:h-16" />
                </Link>

                {/* Desktop Menu */}
                <div className="hidden lg:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <div
                            key={link.name}
                            className="relative group"
                            onMouseEnter={() => setActiveDropdown(link.name)}
                            onMouseLeave={() => setActiveDropdown(null)}
                        >
                            <Link
                                to={link.path}
                                className={`flex items-center font-medium hover:text-accent transition-colors ${scrolled ? 'text-primary' : 'text-white'}`}
                            >
                                {link.name}
                                {link.dropdown && <FaChevronDown className="ml-1 text-xs" />}
                            </Link>

                            {link.dropdown && (
                                <AnimatePresence>
                                    {activeDropdown === link.name && (
                                        <motion.div
                                            initial="hidden"
                                            animate="visible"
                                            exit="hidden"
                                            variants={dropdownVariants}
                                            className="absolute top-full left-0 w-64 bg-white shadow-xl rounded-lg mt-2 overflow-hidden border-t-4 border-accent"
                                        >
                                            <div className="py-2 max-h-96 overflow-y-auto">
                                                {link.dropdown.map((item, idx) => (
                                                    <Link
                                                        key={idx}
                                                        to={item.path}
                                                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
                                                    >
                                                        {item.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            )}
                        </div>
                    ))}
                    <Link to="/contact" className="bg-accent text-white px-6 py-2 rounded-full font-bold hover:bg-opacity-90 transition-all transform hover:scale-105">
                        Book Appointment
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="lg:hidden text-2xl"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <FaTimes className={scrolled ? 'text-primary' : 'text-white'} /> : <FaBars className={scrolled ? 'text-primary' : 'text-white'} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white overflow-hidden shadow-inner"
                    >
                        <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
                            {navLinks.map((link) => (
                                <div key={link.name}>
                                    <Link
                                        to={link.path}
                                        className="text-primary font-bold text-lg flex justify-between items-center"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                    {link.dropdown && (
                                        <div className="pl-4 mt-2 space-y-2 border-l-2 border-accent">
                                            {link.dropdown.slice(0, 5).map((item, idx) => (
                                                <Link
                                                    key={idx}
                                                    to={item.path}
                                                    className="block text-gray-600 text-sm"
                                                    onClick={() => setIsOpen(false)}
                                                >
                                                    {item.name}
                                                </Link>
                                            ))}
                                            {link.dropdown.length > 5 && (
                                                <Link to={link.path} className="text-accent text-xs italic" onClick={() => setIsOpen(false)}>
                                                    View all...
                                                </Link>
                                            )}
                                        </div>
                                    )}
                                </div>
                            ))}
                            <Link to="/contact" className="bg-accent text-white px-6 py-3 rounded-lg font-bold text-center">
                                Book Appointment
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
