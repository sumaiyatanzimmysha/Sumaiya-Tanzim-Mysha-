import { motion } from 'framer-motion';
import { processSteps } from '../data';

export default function Process() {
  return (
    <section className="py-24 lg:py-32 bg-[#fafafa] dark:bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <div className="mb-16 md:mb-24 text-center max-w-3xl mx-auto">
          <h2 className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-4">Workflow</h2>
          <h3 className="text-4xl md:text-6xl font-bold text-[#111111] dark:text-[#f0f0f0] tracking-tighter leading-[0.9] mb-6">Development Process</h3>
          <p className="text-lg text-gray-600 dark:text-gray-400 font-medium">
            A structured, transparent approach to taking your idea from concept to a launched, production-ready product.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Connector line for desktop */}
              {idx < processSteps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-16 right-[-2rem] h-px bg-gradient-to-r from-gray-800 to-transparent" />
              )}
              
              <div className="text-6xl font-bold text-gray-900 mb-6">{step.step}</div>
              <h3 className="text-xl font-bold text-[#111111] dark:text-[#f0f0f0] tracking-tight mb-4 relative z-10">{step.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 font-medium leading-relaxed relative z-10">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
