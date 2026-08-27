import { motion } from 'framer-motion';
import { services } from '../data';
import { Layers } from 'lucide-react';

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-[#fafafa] dark:bg-[#050505] border-t border-gray-200 dark:border-gray-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <div className="mb-16 md:mb-24">
          <h2 className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-4">Services</h2>
          <h3 className="text-4xl md:text-6xl font-bold text-[#111111] dark:text-[#f0f0f0] tracking-tighter leading-[0.9] mb-6">What I Can <span className="text-blue-500">Build</span></h3>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl font-medium">
            From visual design to database architecture, I provide comprehensive digital solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-800 rounded-2xl p-8 lg:p-12 hover:border-blue-500 transition-colors duration-300"
            >
              <div className="w-14 h-14 rounded bg-blue-900/20 text-blue-500 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                <Layers size={24} />
              </div>
              <h3 className="text-2xl font-bold text-[#111111] dark:text-[#f0f0f0] tracking-tight mb-4">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 font-medium leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
