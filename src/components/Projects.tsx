import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { projects as staticProjects } from '../data';
import { ArrowRight, Loader2 } from 'lucide-react';
import { db } from '../firebase';
import { collection, getDocs } from 'firebase/firestore';

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [allProjects, setAllProjects] = useState<any[]>(staticProjects);
  const [loading, setLoading] = useState(true);
  
  const categories = ['All', 'Websites', 'Web Apps', 'UI/UX'];

  useEffect(() => {
    const fetchFirebaseProjects = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'projects'));
        const firebaseProjects = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          shortDescription: doc.data().description // mapping description to shortDescription for display
        }));
        
        // Merge firebase projects first so they appear newer, then static projects
        const firebaseIds = new Set(firebaseProjects.map(p => p.id));
        setAllProjects([
          ...firebaseProjects, 
          ...staticProjects.filter(p => !firebaseIds.has(p.id))
        ]);
      } catch (error) {
        console.error("Error fetching projects", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFirebaseProjects();
  }, []);

  const filteredProjects = filter === 'All' 
    ? allProjects 
    : allProjects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-24 lg:py-32 bg-[#fafafa] dark:bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-24">
          <div>
            <h2 className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-6">Selected Work</h2>
            <p className="text-3xl md:text-5xl font-bold tracking-tighter text-[#111111] dark:text-[#f0f0f0] max-w-xl leading-[0.9]">
              Websites and applications I've designed and built.
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all border ${
                  filter === cat 
                    ? 'bg-black border-black text-white dark:bg-white dark:border-white dark:text-black' 
                    : 'bg-transparent border-gray-300 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-900 hover:text-black dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="group flex flex-col"
              >
                <Link to={`/project/${project.id}`} className="block relative aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-800">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-transparent z-10" />
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gray-200 dark:bg-black/40 group-hover:bg-transparent transition-colors duration-500 z-20" />
                  <div className="absolute top-6 left-6 px-3 py-1.5 rounded bg-gray-200 dark:bg-black/60 backdrop-blur-md border border-gray-300 dark:border-gray-800 text-[10px] uppercase tracking-widest font-bold text-black dark:text-white z-30">
                    {project.category}
                  </div>
                </Link>
                
                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-[#111111] dark:text-[#f0f0f0] mb-3 flex items-center justify-between">
                    <Link to={`/project/${project.id}`} className="hover:text-blue-400 transition-colors">
                      {project.title}
                    </Link>
                    <Link to={`/project/${project.id}`} className="text-blue-500 hover:text-blue-400 transition-all font-bold text-sm tracking-widest uppercase">
                      View
                    </Link>
                  </h3>
                  <p className="text-sm font-medium text-gray-500 mb-6 line-clamp-2">
                    {project.shortDescription}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies?.slice(0, 3).map((tech: string) => (
                      <span key={tech} className="text-[10px] font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-800 px-3 py-1.5 rounded">
                        {tech}
                      </span>
                    ))}
                    {project.technologies && project.technologies.length > 3 && (
                      <span className="text-[10px] font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-800 px-3 py-1.5 rounded">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
