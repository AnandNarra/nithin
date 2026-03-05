import React from 'react';
import { FaFacebook, FaInstagram, FaYoutube, FaWhatsapp } from 'react-icons/fa';

const FloatingSocials = () => {
    const socials = [
        { icon: <FaFacebook />, color: 'bg-[#3b5998]', link: '#' },
        { icon: <FaInstagram />, color: 'bg-[#e4405f]', link: '#' },
        { icon: <FaYoutube />, color: 'bg-[#cd201f]', link: '#' },
        { icon: <FaWhatsapp />, color: 'bg-[#25d366]', link: '#' }
    ];

    return (
        <div className="fixed left-0 top-1/2 -translate-y-1/2 z-[60] hidden md:flex flex-col space-y-1">
            {socials.map((social, idx) => (
                <a
                    key={idx}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${social.color} text-white p-3 text-xl transition-all hover:pl-6 first:rounded-tr-lg last:rounded-br-lg`}
                >
                    {social.icon}
                </a>
            ))}
        </div>
    );
};

export default FloatingSocials;
