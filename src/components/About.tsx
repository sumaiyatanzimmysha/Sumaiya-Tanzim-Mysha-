import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-[#fafafa] dark:bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
          <h2 className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-4">About Me</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-[#111111] dark:text-[#f0f0f0] tracking-tighter leading-[1.1] mb-8">From idea to <span className="text-blue-500">launch.</span></h3>
          <div className="space-y-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            <p>
              I combine design thinking and full-stack development to create complete web experiences. 
              Rather than treating design and development as separate phases, I bridge the gap, ensuring that 
              what gets designed is exactly what gets built—efficiently and beautifully.
            </p>
            <p>
              My expertise spans across building business websites, complex web applications, booking platforms, 
              and management dashboards. I specialize in Firebase-powered systems, robust authentication, 
              and database-driven architectures.
            </p>
            <ul className="grid sm:grid-cols-2 gap-4 mt-8 pt-8 border-t border-gray-200 dark:border-gray-900 text-sm font-bold text-[#111111] dark:text-[#f0f0f0]">
              <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-blue-500"/> Business Websites</li>
              <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-blue-500"/> Web Applications</li>
              <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-blue-500"/> Booking Platforms</li>
              <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-blue-500"/> Management Dashboards</li>
            </ul>
          </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
