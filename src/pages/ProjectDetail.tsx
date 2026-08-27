import { GithubIcon as Github } from "../components/icons";
import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, Loader2, Link as LinkIcon, Check } from 'lucide-react';
import { projects as staticProjects } from '../data';
import { db } from '../firebase';
import { doc, getDoc, collection, getDocs } from 'firebase/firestore';

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [allProjects, setAllProjects] = useState<any[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchAllProjects = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'projects'));
        const firebaseProjects = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          overview: doc.data().description || "Project overview not provided.",
          problem: doc.data().problem || "Not specified.",
          designApproach: doc.data().designApproach || "Not specified.",
          devApproach: doc.data().devApproach || "Not specified.",
          challenges: doc.data().challenges || "Not specified.",
          solution: doc.data().solution || "Not specified.",
          role: doc.data().role || "Developer",
          keyFeatures: doc.data().keyFeatures || ["Feature listing not available"],
          screenshots: doc.data().screenshots || [],
          liveDemo: doc.data().liveUrl || "",
          sourceCode: doc.data().githubUrl || ""
        }));
        
        const firebaseIds = new Set(firebaseProjects.map(p => p.id));
        setAllProjects([
          ...firebaseProjects, 
          ...staticProjects.filter(p => !firebaseIds.has(p.id))
        ]);
      } catch (error) {
        console.error("Error fetching projects", error);
        setAllProjects([...staticProjects]);
      }
    };
    fetchAllProjects();
  }, []);

  useEffect(() => {
    if (allProjects.length === 0) return;

    const currentProject = allProjects.find(p => p.id === id);
    if (currentProject) {
      setProject(currentProject);
      setLoading(false);
    } else {
      navigate('/');
    }
  }, [id, navigate, allProjects]);

  useEffect(() => {
    // scroll to top when id changes
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} | Portfolio`;
      
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.setAttribute('name', 'description');
        document.head.appendChild(metaDescription);
      }
      
      // Try to use shortDescription, fallback to overview, then fallback to empty string
      const descriptionText = project.shortDescription || project.overview || 'Project detail page';
      // Truncate to reasonable meta description length if necessary (usually ~155 chars)
      const truncatedDesc = descriptionText.length > 155 ? descriptionText.substring(0, 155) + '...' : descriptionText;
      
      metaDescription.setAttribute('content', truncatedDesc);
    }
    
    // Cleanup function to reset title/meta when unmounting (optional but good practice)
    return () => {
      document.title = "Portfolio";
    };
  }, [project]);

  if (loading) {
    return (
      <div className="pt-32 pb-24 min-h-screen flex items-center justify-center bg-[#fafafa] dark:bg-[#050505]">
        <Loader2 className="animate-spin text-blue-500" size={48} />
      </div>
    );
  }

  if (!project) return null;

  const currentIndex = allProjects.findIndex(p => p.id === project.id);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : allProjects[allProjects.length - 1];
  const nextProject = currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : allProjects[0];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="pt-24 pb-24 lg:pt-32 bg-[#fafafa] dark:bg-[#050505] min-h-screen">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        
        <Link to="/" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black dark:hover:text-white transition-colors mb-12 group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded border border-gray-300 dark:border-gray-800 bg-gray-100 dark:bg-gray-900 text-[10px] font-bold uppercase tracking-widest text-gray-600 dark:text-gray-300">
              {project.category}
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-[#111111] dark:text-[#f0f0f0] tracking-tighter mb-6 leading-[0.9]">
            {project.title}
          </h1>
          
          <p className="text-xl text-gray-600 dark:text-gray-400 font-medium leading-relaxed mb-10">
            {project.overview}
          </p>

          <div className="flex flex-wrap gap-4 mb-16">
            {project.liveDemo && project.liveDemo !== '#' && (
              <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-blue-600 text-white font-bold text-sm uppercase tracking-widest rounded-xl hover:bg-blue-700 transition-colors flex items-center gap-2">
                Live Demo <ExternalLink size={16} />
              </a>
            )}
            {project.sourceCode && project.sourceCode !== '#' && (
              <a href={project.sourceCode} target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-transparent border border-gray-300 dark:border-gray-800 text-black dark:text-white font-bold text-sm uppercase tracking-widest rounded-xl hover:bg-gray-100 dark:bg-gray-900 transition-colors flex items-center gap-2">
                Source Code <Github size={16} />
              </a>
            )}
            <button 
              onClick={handleCopyLink}
              className="px-6 py-3 bg-transparent border border-gray-300 dark:border-gray-800 text-black dark:text-white font-bold text-sm uppercase tracking-widest rounded-xl hover:bg-gray-100 dark:bg-gray-900 transition-colors flex items-center gap-2"
            >
              {copied ? 'Copied!' : 'Copy Link'} {copied ? <Check size={16} className="text-green-500" /> : <LinkIcon size={16} />}
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="aspect-video rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-800 mb-16 md:mb-24 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/10 to-transparent z-10 pointer-events-none" />
          <img src={project.image} alt={project.title} className="w-full h-full object-cover relative z-0" />
        </motion.div>

        <div className="grid md:grid-cols-[1fr_250px] gap-12 lg:gap-24 mb-16 md:mb-24">
          <div className="space-y-16">
            <section>
              <h2 className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-4">The Problem</h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 font-medium leading-relaxed">{project.problem}</p>
            </section>
            <section>
              <h2 className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-4">Design Approach</h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 font-medium leading-relaxed">{project.designApproach}</p>
            </section>
            <section>
              <h2 className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-4">Development Approach</h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 font-medium leading-relaxed">{project.devApproach}</p>
            </section>
            <section>
              <h2 className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-4">Challenges & Solutions</h2>
              <div className="bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-800 rounded-xl p-6 lg:p-8 space-y-6">
                <div>
                  <h3 className="text-sm font-bold text-[#111111] dark:text-[#f0f0f0] uppercase tracking-widest mb-2">Challenge</h3>
                  <p className="text-gray-600 dark:text-gray-400 font-medium leading-relaxed">{project.challenges}</p>
                </div>
                <div className="w-full h-px bg-gray-800" />
                <div>
                  <h3 className="text-sm font-bold text-[#111111] dark:text-[#f0f0f0] uppercase tracking-widest mb-2">Solution</h3>
                  <p className="text-gray-600 dark:text-gray-400 font-medium leading-relaxed">{project.solution}</p>
                </div>
              </div>
            </section>
          </div>

          <div className="space-y-10 order-first md:order-last bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-800 rounded-xl p-6 lg:p-8 h-fit">
            <div>
              <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">Role</h3>
              <p className="text-gray-600 dark:text-gray-300 font-bold tracking-tight">{project.role}</p>
            </div>
            <div>
              <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies?.map((tech: string) => (
                  <span key={tech} className="text-[10px] font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 bg-gray-200 dark:bg-black/40 px-3 py-1.5 rounded border border-gray-300 dark:border-gray-800">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">Key Features</h3>
              <ul className="space-y-2">
                {project.keyFeatures.map((feature, idx) => (
                  <li key={idx} className="text-gray-600 dark:text-gray-400 font-medium flex items-start gap-2 text-sm">
                    <span className="text-blue-500 mt-1 shrink-0 font-bold">•</span> {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {project.screenshots && project.screenshots.length > 0 && (
          <section className="mb-24">
            <h2 className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-8">Screenshots</h2>
            <div className="grid gap-8">
              {project.screenshots.map((shot, idx) => (
                <div key={idx} className="aspect-video rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-800 relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/10 to-transparent z-10 pointer-events-none" />
                  <img src={shot} alt={`${project.title} screenshot ${idx + 1}`} className="w-full h-full object-cover relative z-0" />
                </div>
              ))}
            </div>
          </section>
        )}
        
        <div className="border-t border-gray-200 dark:border-gray-900 pt-12 text-center mb-16">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tighter text-[#111111] dark:text-[#f0f0f0] mb-6">Want a similar solution?</h2>
          <a href="/#contact" className="inline-flex px-8 py-4 bg-blue-600 text-white font-bold uppercase tracking-widest text-sm rounded-xl hover:bg-blue-700 transition-colors">
            Let's discuss your project
          </a>
        </div>

        {allProjects.length > 1 && (
          <div className="border-t border-gray-200 dark:border-gray-900 pt-12 flex flex-col sm:flex-row justify-between items-center gap-8">
            <Link to={`/project/${prevProject.id}`} className="group flex items-center gap-4 text-left mr-auto">
              <div className="w-12 h-12 rounded-full border border-gray-300 dark:border-gray-800 flex items-center justify-center group-hover:bg-gray-100 dark:group-hover:bg-gray-900 transition-colors shrink-0">
                <ArrowLeft size={20} className="text-gray-600 dark:text-gray-400 group-hover:-translate-x-1 transition-transform" />
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">Previous</div>
                <div className="text-sm font-bold text-[#111111] dark:text-[#f0f0f0]">{prevProject.title}</div>
              </div>
            </Link>

            <Link to={`/project/${nextProject.id}`} className="group flex items-center gap-4 text-right ml-auto">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">Next</div>
                <div className="text-sm font-bold text-[#111111] dark:text-[#f0f0f0]">{nextProject.title}</div>
              </div>
              <div className="w-12 h-12 rounded-full border border-gray-300 dark:border-gray-800 flex items-center justify-center group-hover:bg-gray-100 dark:group-hover:bg-gray-900 transition-colors shrink-0">
                <ArrowRight size={20} className="text-gray-600 dark:text-gray-400 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
        )}

      </div>
    </div>
  );
}
