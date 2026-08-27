import { motion } from 'framer-motion';
import { skills } from '../data';
import { Code2, Database, Palette, Laptop } from 'lucide-react';

export default function Skills() {
  const categories = [
    { id: 'frontend', title: 'Frontend', icon: <Code2 size={20} />, data: skills.frontend },
    { id: 'backend', title: 'Backend & Database', icon: <Database size={20} />, data: skills.backend },
    { id: 'design', title: 'Design', icon: <Palette size={20} />, data: skills.design },
    { id: 'development', title: 'Development', icon: <Laptop size={20} />, data: skills.development },
  ];

  return (
    <section id="skills" className="py-24 lg:py-32 bg-[#fafafa] dark:bg-[#050505] border-y border-gray-200 dark:border-gray-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <div className="mb-16 md:mb-24">
          <h2 className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-4">Core Expertise</h2>
          <h3 className="text-4xl md:text-6xl font-bold text-[#111111] dark:text-[#f0f0f0] tracking-tighter leading-[0.9] mb-6">Technologies & <span className="text-blue-500">Skills</span></h3>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl font-medium">
            A comprehensive toolkit designed to build robust, scalable, and visually stunning digital products from end to end.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {categories.map((category, idx) => (
            <motion.div 
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-gray-100 dark:bg-gray-900 border-l-4 border-l-blue-600 border-y border-r border-gray-300 dark:border-gray-800 rounded-xl p-8 lg:p-10"
            >
              <div className="flex items-center gap-4 mb-8 pb-8 border-b border-gray-300 dark:border-gray-800">
                <div className="w-12 h-12 rounded bg-blue-900/20 text-blue-500 flex items-center justify-center">
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold text-[#111111] dark:text-[#f0f0f0]">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.data.map(skill => (
                  <span 
                    key={skill}
                    className="px-3 py-1.5 rounded-full bg-gray-200 dark:bg-black/40 border border-gray-300 dark:border-gray-800 text-xs font-bold uppercase tracking-widest text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white hover:border-blue-500 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
