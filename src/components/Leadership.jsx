import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaUsers, FaHandsHelping, FaChalkboardTeacher, FaStar } from 'react-icons/fa';

const Leadership = ({ leadership }) => {
  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold gradient-text mb-6">
              Leadership & Recognition
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Recognized leadership impact across industry, community, and organizational initiatives
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Awards */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="card p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
                  <FaTrophy className="text-white text-xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Awards & Recognition</h3>
              </div>
              
              <ul className="space-y-3">
                {leadership.awards.map((award, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3"
                  >
                    <FaStar className="text-yellow-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{award}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Industry Leadership */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="card p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
                  <FaUsers className="text-white text-xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Industry Leadership</h3>
              </div>
              
              <ul className="space-y-3">
                {leadership.industryLeadership.map((role, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3"
                  >
                    <FaUsers className="text-primary-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{role}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Community Impact */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="card p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-lg flex items-center justify-center">
                  <FaHandsHelping className="text-white text-xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Community Impact</h3>
              </div>
              
              <ul className="space-y-3">
                {leadership.communityImpact.map((impact, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3"
                  >
                    <FaHandsHelping className="text-green-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{impact}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Knowledge Sharing */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="card p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <FaChalkboardTeacher className="text-white text-xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Knowledge Sharing</h3>
              </div>
              
              <ul className="space-y-3">
                {leadership.knowledgeSharing.map((sharing, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3"
                  >
                    <FaChalkboardTeacher className="text-purple-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{sharing}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Leadership Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
            className="mt-16"
          >
            <div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-8">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Leadership Philosophy
                </h3>
                
                <div className="max-w-4xl mx-auto">
                  <blockquote className="text-lg text-gray-700 italic leading-relaxed mb-6">
                    "True leadership is about empowering others to achieve their full potential while delivering exceptional business outcomes. It's about creating an environment where innovation thrives, teams collaborate seamlessly, and customer value is at the center of every decision."
                  </blockquote>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold gradient-text mb-2">Empower</div>
                      <div className="text-sm text-gray-600">Team Development</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold gradient-text mb-2">Innovate</div>
                      <div className="text-sm text-gray-600">Strategic Thinking</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold gradient-text mb-2">Deliver</div>
                      <div className="text-sm text-gray-600">Business Impact</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Leadership;



