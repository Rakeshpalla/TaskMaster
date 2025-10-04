import React from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = ({ personal }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-max py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Contact Information */}
            <div>
              <h3 className="text-xl font-bold mb-6 gradient-text">Get In Touch</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <FaEnvelope className="text-primary-400" />
                  <a 
                    href={`mailto:${personal.email}`}
                    className="hover:text-primary-400 transition-colors"
                  >
                    {personal.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <FaMapMarkerAlt className="text-primary-400" />
                  <span>Hyderabad, India</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-bold mb-6 gradient-text">Quick Links</h3>
              <div className="space-y-3">
                <a href="#about" className="block hover:text-primary-400 transition-colors">
                  About Me
                </a>
                <a href="#experience" className="block hover:text-primary-400 transition-colors">
                  Experience
                </a>
                <a href="#projects" className="block hover:text-primary-400 transition-colors">
                  Projects
                </a>
                <a href="#skills" className="block hover:text-primary-400 transition-colors">
                  Skills
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-xl font-bold mb-6 gradient-text">Connect</h3>
              <div className="flex gap-4">
                <a
                  href={personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-primary-600 hover:bg-primary-700 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                >
                  <FaLinkedin className="text-white text-xl" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-gray-400 text-sm">
                © {currentYear} Senior Product Management Leader. All rights reserved.
              </div>
              <div className="text-gray-400 text-sm">
                Built with React & Tailwind CSS
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;



