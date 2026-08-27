import { useState, useEffect } from 'react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "./icons";
import { motion } from 'framer-motion';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';

export default function Hero() {
  const [profileUrl, setProfileUrl] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfilePic = async () => {
      try {
        const docRef = doc(db, 'settings', 'profile');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists() && docSnap.data().profileImageUrl) {
          setProfileUrl(docSnap.data().profileImageUrl);
        }
      } catch (error) {
        console.error("Error fetching profile pic:", error);
      }
    };
    fetchProfilePic();
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-24 overflow-hidden">
      {/* Background visual element */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden opacity-20">
        <div className="w-[800px] h-[800px] rounded-full border border-gray-200 dark:border-gray-900 absolute -top-40 -right-40" />
        <div className="w-[600px] h-[600px] rounded-full border border-gray-200 dark:border-gray-900 absolute -bottom-20 -left-20" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="flex items-center gap-2 px-3 py-1.5 text-[10px] uppercase tracking-widest text-gray-500 font-bold">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Available for freelance projects
              </div>
              <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold hidden sm:block">
                • Web Designer & Full-Stack Developer
              </span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-[#111111] dark:text-[#f0f0f0] leading-[0.9] mb-8"
            >
              I design and build <span className="text-blue-500">digital</span> experiences that work.
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-xl leading-relaxed mb-12"
            >
              Modern websites and full-stack web applications designed for performance, usability, and real-world business needs.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4"
            >
              <button 
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white font-bold text-sm rounded-xl hover:bg-blue-700 transition-all text-center"
              >
                View My Work
              </button>
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full sm:w-auto px-8 py-4 bg-transparent border border-gray-300 dark:border-gray-800 text-black dark:text-white font-bold text-sm rounded-xl hover:bg-gray-100 dark:bg-gray-900 transition-all text-center"
              >
                Let's Work Together
              </button>
            </motion.div>
          </div>
          
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="relative w-full max-w-sm"
            >
              <div className="aspect-square bg-gray-100 dark:bg-gray-900 rounded-full overflow-hidden relative border-4 border-white dark:border-gray-800 shadow-xl group">
                {!profileUrl && (
                  <div className="absolute inset-0 bg-gradient-to-tr from-gray-900 to-black flex items-center justify-center">
                    <span className="text-gray-700 font-bold text-[10px] uppercase tracking-widest text-center px-4">Profile Image Placeholder</span>
                  </div>
                )}
                <img 
                  src={profileUrl || "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800"} 
                  alt={profileUrl ? "Profile" : "Profile Placeholder"} 
                  className={`w-full h-full object-cover transition-all duration-500 ${profileUrl ? 'opacity-100 group-hover:scale-105' : 'opacity-50 mix-blend-overlay group-hover:opacity-70'}`}
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-blue-900/20 rounded-full blur-3xl -z-10" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
