import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export default function WhyWorkWithMe() {
  const reasons = [
    "Design + development in one seamless workflow",
    "Responsive and mobile-first thinking by default",
    "Utilization of modern, scalable technologies",
    "Clean, maintainable, and well-documented implementation",
    "Business-focused solutions, not just code",
    "Meticulous attention to user experience (UX)",
    "End-to-end project ownership from start to finish"
  ];

  return (
    <section className="py-24 lg:py-32 bg-[#fafafa] dark:bg-[#050505] border-y border-gray-200 dark:border-gray-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-4">Value Proposition</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-[#111111] dark:text-[#f0f0f0] tracking-tighter leading-[0.9] mb-8">Why Work With Me</h3>
            <p className="text-lg text-gray-600 dark:text-gray-400 font-medium leading-relaxed mb-12 max-w-xl">
              I don't just write code or draw interfaces. I build digital products that solve real problems, prioritizing both aesthetics and robust engineering.
            </p>
            <div className="space-y-5">
              {reasons.map((reason, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <CheckCircle2 className="text-blue-500 mt-1 shrink-0" size={20} />
                  <span className="text-gray-600 dark:text-gray-300 font-bold tracking-tight">{reason}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-800 rounded-2xl p-8 md:p-12 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-900/20 rounded-bl-full" />
            <h3 className="text-2xl font-bold text-[#111111] dark:text-[#f0f0f0] tracking-tighter mb-6 relative z-10">The Value of a Hybrid</h3>
            <p className="text-gray-600 dark:text-gray-400 font-medium leading-relaxed mb-6 relative z-10">
              Hiring separate designers and developers often leads to miscommunication, technical debt, and compromised designs.
            </p>
            <p className="text-gray-600 dark:text-gray-400 font-medium leading-relaxed relative z-10">
              As a Web Designer & Full-Stack Developer, I inherently understand the technical constraints of my designs, and the aesthetic requirements of my code. This hybrid approach guarantees a final product that is visually stunning, technically sound, and delivered faster.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
