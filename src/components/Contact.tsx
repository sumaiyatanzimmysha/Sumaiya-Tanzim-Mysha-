import { GithubIcon as Github, LinkedinIcon as Linkedin } from "./icons";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '../data';
import { Mail, Mail, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMessage('Please fill out all required fields.');
      setStatus('error');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('https://formsubmit.co/ajax/sumaiyatanzimmysha@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `New Portfolio Inquiry - ${formData.projectType || 'General'}`,
          name: formData.name,
          email: formData.email,
          projectType: formData.projectType,
          message: formData.message
        }),
      });

      const data = await response.json();

      if (data.success === "true" || response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', projectType: '', message: '' });
      } else {
        setStatus('error');
        setErrorMessage(data.error || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage('Failed to send message. Please check your connection.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.id]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-[#fafafa] dark:bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-4">Contact</h2>
            <h3 className="text-5xl md:text-7xl font-bold text-[#111111] dark:text-[#f0f0f0] tracking-tighter leading-[0.9] mb-8">Have an idea?<br/><span className="text-blue-500">Let's build it.</span></h3>
            <p className="text-lg text-gray-600 dark:text-gray-400 font-medium max-w-md leading-relaxed mb-12">
              Whether you need a business website, web application, dashboard, or a completely custom digital experience, I'd love to hear about your project.
            </p>
            
            <div className="space-y-6">
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-4 text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors group">
                <div className="w-12 h-12 rounded bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-800 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-500 group-hover:text-black dark:group-hover:text-white transition-colors">
                  <Mail size={20} />
                </div>
                <span className="text-lg font-bold tracking-tight">{siteConfig.email}</span>
              </a>
              <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors group">
                <div className="w-12 h-12 rounded bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-800 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-500 group-hover:text-black dark:group-hover:text-white transition-colors">
                  <Linkedin size={20} />
                </div>
                <span className="text-lg font-bold tracking-tight">LinkedIn</span>
              </a>
              <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors group">
                <div className="w-12 h-12 rounded bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-800 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-500 group-hover:text-black dark:group-hover:text-white transition-colors">
                  <Github size={20} />
                </div>
                <span className="text-lg font-bold tracking-tight">GitHub</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-800 rounded-2xl p-8 lg:p-12"
          >
            {status === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
                  className="w-20 h-20 rounded-full bg-blue-900/20 text-blue-500 border border-blue-500/20 flex items-center justify-center mb-6"
                >
                  <CheckCircle2 size={40} />
                </motion.div>
                <h3 className="text-3xl font-bold tracking-tighter text-[#111111] dark:text-[#f0f0f0]">Thank you for your message</h3>
                <p className="text-gray-600 dark:text-gray-400 font-medium max-w-sm mb-4">
                  Your inquiry has been successfully sent. I will review it and get back to you shortly.
                </p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="mt-6 px-6 py-3 bg-gray-800 text-white font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-gray-700 transition-colors"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <label htmlFor="name" className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-[#fafafa] dark:bg-[#050505] border border-gray-300 dark:border-gray-800 rounded-xl px-5 py-4 text-black dark:text-white focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="John Doe"
                    disabled={status === 'loading'}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-[#fafafa] dark:bg-[#050505] border border-gray-300 dark:border-gray-800 rounded-xl px-5 py-4 text-black dark:text-white focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="john@example.com"
                    disabled={status === 'loading'}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="projectType" className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Project Type</label>
                  <select 
                    id="projectType" 
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full bg-[#fafafa] dark:bg-[#050505] border border-gray-300 dark:border-gray-800 rounded-xl px-5 py-4 text-gray-600 dark:text-gray-400 focus:outline-none focus:border-blue-500 transition-colors appearance-none font-bold"
                    disabled={status === 'loading'}
                  >
                    <option value="">Select a project type...</option>
                    <option value="website">Website Design & Development</option>
                    <option value="webapp">Full-Stack Web Application</option>
                    <option value="dashboard">Management Dashboard</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Message</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-[#fafafa] dark:bg-[#050505] border border-gray-300 dark:border-gray-800 rounded-xl px-5 py-4 text-black dark:text-white focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    placeholder="Tell me about your project..."
                    disabled={status === 'loading'}
                  />
                </div>
                
                {status === 'error' && (
                  <div className="flex items-center gap-2 text-red-500 text-sm font-bold bg-red-900/10 p-4 rounded-xl border border-red-900/20">
                    <AlertCircle size={16} />
                    <span>{errorMessage}</span>
                  </div>
                )}
                
                <button 
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full bg-blue-600 text-white font-bold text-sm uppercase tracking-widest rounded-xl px-5 py-4 hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? 'Sending...' : 'Send Message'}
                  {status !== 'loading' && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
                </button>
              </form>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
