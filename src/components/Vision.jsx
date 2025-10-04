import React from 'react';
import { motion } from 'framer-motion';
import { FaTarget, FaRocket, FaUsers, FaLightbulb } from 'react-icons/fa';

const Vision = ({ vision }) => {
  const icons = [FaTarget, FaRocket, FaUsers, FaLightbulb];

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
              {vision.title}
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              {vision.content}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {vision.goals.map((goal, index) => {
              const IconComponent = icons[index];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="card p-8 hover:shadow-2xl transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
                        <IconComponent className="text-white text-xl" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-700 text-lg leading-relaxed">
                        {goal}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Vision Statement */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <div className="bg-white rounded-2xl p-8 shadow-xl max-w-4xl mx-auto">
              <blockquote className="text-xl md:text-2xl text-gray-700 italic leading-relaxed">
                "Leading with vision, executing with precision, and delivering with excellence."
              </blockquote>
              <div className="mt-4 text-primary-600 font-semibold">
                — Core Leadership Philosophy
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Vision;



