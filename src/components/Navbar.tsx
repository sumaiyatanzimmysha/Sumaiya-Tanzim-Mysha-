import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { siteConfig } from '../data';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)
        ? 'dark'
        : 'light';
    }
    return 'dark';
  });
  
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (!isHome) return;
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Projects', id: 'projects' },
    { name: 'Services', id: 'services' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#fafafa] dark:bg-[#050505]/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-900 py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold tracking-tighter uppercase text-black dark:text-white flex items-center gap-2">
          <span className="block">{siteConfig.name.split(' ')[0]}.</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {isHome ? (
            navLinks.map(link => (
              <button 
                key={link.id} 
                onClick={() => scrollToSection(link.id)}
                className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-black dark:hover:text-white transition-colors"
              >
                {link.name}
              </button>
            ))
          ) : (
            <Link to="/" className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-black dark:hover:text-white transition-colors">
              Back to Home
            </Link>
          )}
          
          <button
            onClick={toggleTheme}
            className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-black dark:hover:text-white transition-colors p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          
          <button 
            onClick={() => {
              if(isHome) scrollToSection('contact');
              else window.location.href = '/#contact';
            }}
            className="bg-black text-white dark:bg-white dark:text-black px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-blue-600 hover:text-white dark:hover:bg-blue-500 dark:hover:text-black dark:hover:text-white transition-all"
          >
            Let's Work Together
          </button>
        </nav>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="text-gray-600 dark:text-gray-400 p-2"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button 
            className="text-gray-600 dark:text-gray-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#fafafa] dark:bg-[#050505] border-b border-gray-200 dark:border-gray-900 px-6 py-6 flex flex-col gap-6 shadow-2xl">
          {isHome ? (
            navLinks.map(link => (
              <button 
                key={link.id} 
                onClick={() => scrollToSection(link.id)}
                className="text-lg font-medium text-gray-800 dark:text-gray-300 text-left"
              >
                {link.name}
              </button>
            ))
          ) : (
            <Link 
              to="/" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-medium text-gray-800 dark:text-gray-300 text-left"
            >
              Back to Home
            </Link>
          )}
          <button 
            onClick={() => {
              if(isHome) scrollToSection('contact');
              else window.location.href = '/#contact';
            }}
            className="bg-black text-white dark:bg-white dark:text-black px-6 py-3 rounded-xl mt-4 w-full text-xs font-bold uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all"
          >
            Let's Work Together
          </button>
        </div>
      )}
    </header>
  );
}
