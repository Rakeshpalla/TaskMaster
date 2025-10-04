import React from 'react';
import { motion } from 'framer-motion';
import { FaProjectDiagram, FaCalendarAlt, FaChartLine, FaTrophy } from 'react-icons/fa';

const Projects = ({ projects }) => {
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
              Professional & Notable Projects
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Strategic initiatives that delivered measurable business impact and drove digital transformation
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="card p-8 hover:shadow-2xl transition-all duration-300 group"
              >
                {/* Project Header */}
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <FaProjectDiagram className="text-white text-xl" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <FaCalendarAlt />
                        <span>{project.year}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Project Description */}
                <div className="mb-6">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    {project.description}
                  </p>
                </div>

                {/* Impact Metrics */}
                <div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <FaChartLine className="text-primary-500" />
                    <span className="font-semibold text-gray-900">Business Impact</span>
                  </div>
                  <p className="text-primary-600 font-medium">
                    {project.impact}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Project Success Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
            className="mt-16"
          >
            <div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-8">
              <div className="text-center mb-8">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <FaTrophy className="text-primary-500 text-2xl" />
                  <h3 className="text-2xl font-bold text-gray-900">
                    Project Success Metrics
                  </h3>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">30%</div>
                  <div className="text-sm text-gray-600">Digital Adoption Growth</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">25%</div>
                  <div className="text-sm text-gray-600">Cost Reduction</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">20%</div>
                  <div className="text-sm text-gray-600">Faster Release Cycles</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">15%</div>
                  <div className="text-sm text-gray-600">Operational Efficiency</div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;



