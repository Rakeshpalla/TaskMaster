import React from 'react';
import { motion } from 'framer-motion';

const About = ({ about }) => {
  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl font-bold gradient-text mb-8">
            {about.title}
          </h2>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="prose prose-lg mx-auto text-gray-700 leading-relaxed"
          >
            <p className="text-lg md:text-xl">
              {about.content}
            </p>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16"
          >
            <div className="card p-6 text-center">
              <div className="text-4xl font-bold gradient-text mb-2">19+</div>
              <div className="text-gray-600 font-medium">Years Experience</div>
            </div>
            
            <div className="card p-6 text-center">
              <div className="text-4xl font-bold gradient-text mb-2">5+</div>
              <div className="text-gray-600 font-medium">Enterprise Products Launched</div>
            </div>
            
            <div className="card p-6 text-center">
              <div className="text-4xl font-bold gradient-text mb-2">10+</div>
              <div className="text-gray-600 font-medium">Product Managers Mentored</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;



