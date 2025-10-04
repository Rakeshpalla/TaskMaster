import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCertificate, FaUniversity, FaAward } from 'react-icons/fa';

const Education = ({ education }) => {
  const getIcon = (type) => {
    switch (type) {
      case 'Education':
        return FaUniversity;
      case 'Certification':
        return FaCertificate;
      default:
        return FaGraduationCap;
    }
  };

  const getIconColor = (type) => {
    switch (type) {
      case 'Education':
        return 'from-blue-500 to-blue-600';
      case 'Certification':
        return 'from-green-500 to-green-600';
      default:
        return 'from-primary-500 to-accent-500';
    }
  };

  return (
    <section className="section-padding gradient-bg">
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
              Education & Certifications
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Continuous learning and professional development to stay at the forefront of product management excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {education.map((item, index) => {
              const IconComponent = getIcon(item.type);
              const iconColor = getIconColor(item.type);
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="card p-6 hover:shadow-2xl transition-all duration-300 group"
                >
                  <div className="text-center">
                    <div className={`w-16 h-16 bg-gradient-to-r ${iconColor} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="text-white text-2xl" />
                    </div>
                    
                    <div className="mb-3">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        item.type === 'Education' 
                          ? 'bg-blue-100 text-blue-800' 
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {item.type}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                      {item.degree}
                    </h3>
                    
                    <p className="text-gray-600 font-medium">
                      {item.institution}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Learning Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
            className="mt-16"
          >
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <div className="text-center">
                <div className="flex items-center justify-center gap-3 mb-6">
                  <FaAward className="text-primary-500 text-2xl" />
                  <h3 className="text-2xl font-bold text-gray-900">
                    Continuous Learning Philosophy
                  </h3>
                </div>
                
                <div className="max-w-4xl mx-auto">
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    "In the rapidly evolving landscape of product management and technology, continuous learning is not just an advantage—it's a necessity. I believe in staying current with industry best practices, emerging technologies, and leadership methodologies to deliver exceptional value to organizations and teams."
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold gradient-text mb-2">5+</div>
                      <div className="text-sm text-gray-600">Professional Certifications</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold gradient-text mb-2">100+</div>
                      <div className="text-sm text-gray-600">Hours of Continuous Learning</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold gradient-text mb-2">3</div>
                      <div className="text-sm text-gray-600">Industry Domains Mastered</div>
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

export default Education;



