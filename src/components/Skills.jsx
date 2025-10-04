import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaChartLine, 
  FaUsers, 
  FaUserCheck, 
  FaRocket, 
  FaGraduationCap, 
  FaHandshake, 
  FaCogs 
} from 'react-icons/fa';

const Skills = ({ skills }) => {
  const skillIcons = [
    FaChartLine,    // Product Leadership & Strategy
    FaUsers,        // Cross-Functional Leadership
    FaUserCheck,    // Customer-Centric Product Development
    FaRocket,       // Execution & Delivery
    FaGraduationCap, // Team Leadership
    FaHandshake,    // Stakeholder Engagement
    FaCogs          // Agile Practices
  ];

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
              {skills.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.categories.map((skill, index) => {
              const IconComponent = skillIcons[index];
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
                    <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="text-white text-2xl" />
                    </div>
                    
                    <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                      {skill.title}
                    </h3>
                    
                    <p className="text-gray-600 leading-relaxed">
                      {skill.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Skills Summary */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
            className="mt-16"
          >
            <div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-8">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Leadership Impact Metrics
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold gradient-text mb-2">100%</div>
                    <div className="text-sm text-gray-600">Stakeholder Alignment</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold gradient-text mb-2">30%</div>
                    <div className="text-sm text-gray-600">Adoption Increase</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold gradient-text mb-2">20%</div>
                    <div className="text-sm text-gray-600">Faster Delivery</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold gradient-text mb-2">25%</div>
                    <div className="text-sm text-gray-600">Satisfaction Boost</div>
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

export default Skills;



