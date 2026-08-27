import { GithubIcon as Github, LinkedinIcon as Linkedin } from "./icons";
import { Link } from 'react-router-dom';
import { siteConfig } from '../data';
import { Mail, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#fafafa] dark:bg-[#050505] border-t border-gray-200 dark:border-gray-900 py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
        <div className="max-w-sm">
          <Link to="/" className="text-xl font-bold tracking-tight text-[#111111] dark:text-[#f0f0f0] flex items-center gap-2 mb-4">
            <span className="w-8 h-8 rounded bg-blue-600 text-white flex items-center justify-center text-sm font-bold">
              {siteConfig.name.charAt(0)}
            </span>
            <span>{siteConfig.name}</span>
          </Link>
          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed font-medium">
            {siteConfig.title}. Designing and building modern websites and web applications that look great, work smoothly, and solve real business problems.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-8 sm:gap-16">
          <div className="flex flex-col gap-3">
            <h4 className="text-[#111111] dark:text-[#f0f0f0] font-bold tracking-tight uppercase text-xs mb-2">Connect</h4>
            <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className="group text-sm text-gray-500 font-bold flex items-center gap-2 hover:text-black dark:hover:text-white transition-all duration-300">
              <Linkedin size={16} className="group-hover:text-blue-500 group-hover:scale-110 transition-all duration-300" />
              <span className="group-hover:translate-x-1 transition-transform duration-300">LinkedIn</span>
            </a>
            <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" className="group text-sm text-gray-500 font-bold flex items-center gap-2 hover:text-black dark:hover:text-white transition-all duration-300">
              <Github size={16} className="group-hover:text-black dark:group-hover:text-white group-hover:scale-110 transition-all duration-300" />
              <span className="group-hover:translate-x-1 transition-transform duration-300">GitHub</span>
            </a>
            <a href={`mailto:${siteConfig.email}`} className="group text-sm text-gray-500 font-bold flex items-center gap-2 hover:text-black dark:hover:text-white transition-all duration-300">
              <Mail size={16} className="group-hover:text-red-400 group-hover:scale-110 transition-all duration-300" />
              <span className="group-hover:translate-x-1 transition-transform duration-300">Email</span>
            </a>
          </div>
          
          <div className="flex flex-col gap-3 items-start">
            <h4 className="text-[#111111] dark:text-[#f0f0f0] font-bold tracking-tight uppercase text-xs mb-2">Navigation</h4>
            <a href="/#about" className="inline-block text-sm text-gray-500 font-bold hover:text-black dark:hover:text-white hover:translate-x-1 transition-all duration-300">About</a>
            <a href="/#projects" className="inline-block text-sm text-gray-500 font-bold hover:text-black dark:hover:text-white hover:translate-x-1 transition-all duration-300">Projects</a>
            <a href="/#services" className="inline-block text-sm text-gray-500 font-bold hover:text-black dark:hover:text-white hover:translate-x-1 transition-all duration-300">Services</a>
            <a href="/#contact" className="inline-block text-sm text-gray-500 font-bold hover:text-black dark:hover:text-white hover:translate-x-1 transition-all duration-300">Contact</a>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-12 pt-8 border-t border-gray-200 dark:border-gray-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-bold uppercase tracking-widest text-gray-600">
        <p>© {currentYear} {siteConfig.name}. All rights reserved.</p>
        <p>Designed & built with care.</p>
      </div>
    </footer>
  );
}
