import React, { useState, useEffect } from 'react';
import { auth, db, storage } from '../firebase';
import { signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged, User } from 'firebase/auth';
import { collection, addDoc, getDocs, getDoc, deleteDoc, doc, setDoc } from 'firebase/firestore';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { Trash2, Plus, LogOut, Loader2, Upload, Pencil, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { projects as staticProjects } from '../data';

export default function Admin() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState<any[]>([]);
  const [uploadingPic, setUploadingPic] = useState(false);
  const [statsData, setStatsData] = useState({
    projectsBuilt: "4+",
    technologies: "15+",
    responsive: "100%",
    development: "End-to-End"
  });
  const [savingStats, setSavingStats] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Websites',
    image: '',
    liveUrl: '',
    githubUrl: '',
    year: new Date().getFullYear().toString(),
    technologies: '',
    problem: '',
    designApproach: '',
    devApproach: '',
    challenges: '',
    solution: '',
    role: '',
    keyFeatures: '',
    screenshots: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
      if (currentUser) {
        fetchProjects();
        fetchStats();
      }
    });
    return () => unsubscribe();
  }, []);

  const fetchProjects = async () => {
    const querySnapshot = await getDocs(collection(db, 'projects'));
    const firebaseProjects = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    const firebaseIds = new Set(firebaseProjects.map(p => p.id));
    const mergedProjects = [
      ...firebaseProjects,
      ...staticProjects.filter(p => !firebaseIds.has(p.id))
    ];
    setProjects(mergedProjects);
  };

  const fetchStats = async () => {
    try {
      const docRef = doc(db, 'settings', 'stats');
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setStatsData(docSnap.data() as any);
      }
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  const handleSaveStats = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingStats(true);
    try {
      await setDoc(doc(db, 'settings', 'stats'), statsData);
      alert("Stats updated successfully!");
    } catch (error) {
      console.error("Error saving stats:", error);
      alert("Failed to save stats.");
    } finally {
      setSavingStats(false);
    }
  };

  const handleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Error signing in", error);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };
  
  const handleProfilePicUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;
    
    setUploadingPic(true);
    try {
      if (file.size > 1048576) {
         alert('File is too large. Please select an image smaller than 1MB.');
         setUploadingPic(false);
         return;
      }
      
      const reader = new FileReader();
      reader.onloadend = async () => {
        try {
          const base64String = reader.result as string;
          await setDoc(doc(db, 'settings', 'profile'), {
            profileImageUrl: base64String,
            updatedAt: new Date()
          });
          alert('Profile picture updated successfully!');
        } catch (error) {
          console.error("Error saving image:", error);
          alert('Failed to save image to database.');
        } finally {
          setUploadingPic(false);
        }
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("Error processing image:", error);
      alert('Failed to process image.');
      setUploadingPic(false);
    }
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSubmitting(true);
    
    try {
      const techArray = formData.technologies.split(',').map(t => t.trim()).filter(t => t);
      const featureArray = typeof formData.keyFeatures === 'string' ? formData.keyFeatures.split('\n').map(t => t.trim()).filter(t => t) : [];
      const screenshotsArray = typeof formData.screenshots === 'string' ? formData.screenshots.split('\n').map(t => t.trim()).filter(t => t) : [];
      const projectData = {
        ...formData,
        technologies: techArray,
        keyFeatures: featureArray,
        screenshots: screenshotsArray,
        updatedAt: new Date()
      };

      if (editingId) {
        await setDoc(doc(db, 'projects', editingId), projectData, { merge: true });
      } else {
        await addDoc(collection(db, 'projects'), {
          ...projectData,
          createdAt: new Date()
        });
      }
      
      setFormData({
        title: '',
        description: '',
        category: 'Websites',
        image: '',
        liveUrl: '',
        githubUrl: '',
        year: new Date().getFullYear().toString(),
        technologies: '',
        problem: '',
        designApproach: '',
        devApproach: '',
        challenges: '',
        solution: '',
        role: '',
        keyFeatures: '',
        screenshots: ''
      });
      setEditingId(null);
      fetchProjects();
    } catch (error) {
      console.error("Error saving project", error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (project: any) => {
    setEditingId(project.id);
    setFormData({
      title: project.title || '',
      description: project.description || project.shortDescription || '',
      category: project.category || 'Websites',
      image: project.image || '',
      liveUrl: project.liveUrl || project.liveDemo || '',
      githubUrl: project.githubUrl || project.sourceCode || '',
      year: project.year || new Date().getFullYear().toString(),
      technologies: Array.isArray(project.technologies) ? project.technologies.join(', ') : (project.technologies || ''),
      problem: project.problem || '',
      designApproach: project.designApproach || '',
      devApproach: project.devApproach || '',
      challenges: project.challenges || '',
      solution: project.solution || '',
      role: project.role || '',
      keyFeatures: Array.isArray(project.keyFeatures) ? project.keyFeatures.join('\n') : (project.keyFeatures || ''),
      screenshots: Array.isArray(project.screenshots) ? project.screenshots.join('\n') : (project.screenshots || '')
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;
    try {
      await deleteDoc(doc(db, 'projects', id));
      fetchProjects();
    } catch (error) {
      console.error("Error deleting project", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-32 pb-24 flex items-center justify-center">
        <Loader2 className="animate-spin" size={48} />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen pt-32 pb-24 flex items-center justify-center px-6">
        <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 p-8 rounded-2xl max-w-md w-full text-center">
          <h1 className="text-2xl font-bold mb-4">Admin Access</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">Please sign in to manage your portfolio projects.</p>
          <button 
            onClick={handleLogin}
            className="w-full bg-black text-white dark:bg-white dark:text-black font-bold py-3 px-6 rounded-xl hover:opacity-80 transition-opacity"
          >
            Sign in with Google
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 lg:px-12 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-3xl font-bold tracking-tighter uppercase">Project Dashboard</h1>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 text-sm font-bold text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
        >
          <LogOut size={16} /> Logout
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Add Project Form */}
        <div>
          <h2 className="text-xl font-bold mb-6">Profile & Settings</h2>
          
          <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 p-6 rounded-2xl mb-8">
            <h3 className="font-bold text-sm mb-4 uppercase tracking-widest text-gray-500">Update Profile Picture</h3>
            <div className="flex items-center gap-4">
              <label className="flex-1 bg-gray-100 dark:bg-[#0a0a0a] border border-gray-300 dark:border-gray-800 border-dashed rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-200 dark:hover:bg-[#1a1a1a] transition-colors">
                {uploadingPic ? (
                  <Loader2 className="animate-spin text-gray-500" size={24} />
                ) : (
                  <>
                    <Upload className="text-gray-500 mb-2" size={24} />
                    <span className="text-sm font-bold text-gray-500">Select Image</span>
                  </>
                )}
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleProfilePicUpload}
                  className="hidden"
                  disabled={uploadingPic}
                />
              </label>
            </div>
            <p className="text-xs text-gray-500 mt-3">Changes will be visible in the About section on the home page.</p>
          </div>

          <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 p-6 rounded-2xl mb-8">
            <h3 className="font-bold text-sm mb-4 uppercase tracking-widest text-gray-500">Update Homepage Stats</h3>
            <form onSubmit={handleSaveStats} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1 text-gray-500">Projects Built</label>
                  <input required value={statsData.projectsBuilt} onChange={e => setStatsData({...statsData, projectsBuilt: e.target.value})} className="w-full bg-gray-50 dark:bg-[#0a0a0a] border border-gray-300 dark:border-gray-800 rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1 text-gray-500">Technologies</label>
                  <input required value={statsData.technologies} onChange={e => setStatsData({...statsData, technologies: e.target.value})} className="w-full bg-gray-50 dark:bg-[#0a0a0a] border border-gray-300 dark:border-gray-800 rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1 text-gray-500">Responsive</label>
                  <input required value={statsData.responsive} onChange={e => setStatsData({...statsData, responsive: e.target.value})} className="w-full bg-gray-50 dark:bg-[#0a0a0a] border border-gray-300 dark:border-gray-800 rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1 text-gray-500">Development</label>
                  <input required value={statsData.development} onChange={e => setStatsData({...statsData, development: e.target.value})} className="w-full bg-gray-50 dark:bg-[#0a0a0a] border border-gray-300 dark:border-gray-800 rounded-lg px-3 py-2 text-sm" />
                </div>
              </div>
              <button disabled={savingStats} className="w-full bg-black text-white dark:bg-white dark:text-black font-bold py-2 px-4 rounded-lg hover:opacity-80 transition-opacity text-sm flex justify-center items-center">
                {savingStats ? <Loader2 className="animate-spin" size={16} /> : "Save Stats"}
              </button>
            </form>
          </div>

          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">{editingId ? "Edit Project" : "Add New Project"}</h2>
            {editingId && (
              <button 
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setFormData({
                    title: '',
                    description: '',
                    category: 'Websites',
                    image: '',
                    liveUrl: '',
                    githubUrl: '',
                    year: new Date().getFullYear().toString(),
                    technologies: '',
                    problem: '',
                    designApproach: '',
                    devApproach: '',
                    challenges: '',
                    solution: '',
                    role: '',
                    keyFeatures: '',
                    screenshots: ''
                  });
                }}
                className="text-sm font-bold text-gray-500 hover:text-black dark:hover:text-white transition-colors flex items-center gap-1"
              >
                <X size={16} /> Cancel Edit
              </button>
            )}
          </div>
          <form onSubmit={handleSaveProject} className="space-y-4">
            <div>
              <label className="block text-sm font-bold mb-2">Title</label>
              <input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-white dark:bg-[#111] border border-gray-300 dark:border-gray-800 rounded-xl px-4 py-3" />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2">Description</label>
              <textarea required rows={3} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-white dark:bg-[#111] border border-gray-300 dark:border-gray-800 rounded-xl px-4 py-3" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold mb-2">Category</label>
                <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full bg-white dark:bg-[#111] border border-gray-300 dark:border-gray-800 rounded-xl px-4 py-3">
                  <option>Websites</option>
                  <option>Web Apps</option>
                  <option>UI/UX</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Year</label>
                <input required value={formData.year} onChange={e => setFormData({...formData, year: e.target.value})} className="w-full bg-white dark:bg-[#111] border border-gray-300 dark:border-gray-800 rounded-xl px-4 py-3" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold mb-2">Image URL</label>
              <input required value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} className="w-full bg-white dark:bg-[#111] border border-gray-300 dark:border-gray-800 rounded-xl px-4 py-3" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold mb-2">Live URL</label>
                <input value={formData.liveUrl} onChange={e => setFormData({...formData, liveUrl: e.target.value})} className="w-full bg-white dark:bg-[#111] border border-gray-300 dark:border-gray-800 rounded-xl px-4 py-3" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">GitHub URL</label>
                <input value={formData.githubUrl} onChange={e => setFormData({...formData, githubUrl: e.target.value})} className="w-full bg-white dark:bg-[#111] border border-gray-300 dark:border-gray-800 rounded-xl px-4 py-3" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold mb-2">Technologies (comma separated)</label>
              <input required value={formData.technologies} onChange={e => setFormData({...formData, technologies: e.target.value})} className="w-full bg-white dark:bg-[#111] border border-gray-300 dark:border-gray-800 rounded-xl px-4 py-3" placeholder="React, Node.js, Tailwind..." />
            </div>
            
            <div className="pt-6 border-t border-gray-200 dark:border-gray-800">
              <h3 className="text-sm uppercase tracking-widest text-gray-500 font-bold mb-4">Detailed Project Information</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold mb-2">Role</label>
                  <input value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="w-full bg-white dark:bg-[#111] border border-gray-300 dark:border-gray-800 rounded-xl px-4 py-3" placeholder="Lead Developer, Full Stack Engineer..." />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Key Features (newline separated)</label>
                  <textarea rows={4} value={formData.keyFeatures} onChange={e => setFormData({...formData, keyFeatures: e.target.value})} className="w-full bg-white dark:bg-[#111] border border-gray-300 dark:border-gray-800 rounded-xl px-4 py-3" placeholder="Authentication system&#10;Real-time dashboard&#10;Payment integration..." />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">The Problem</label>
                  <textarea rows={3} value={formData.problem} onChange={e => setFormData({...formData, problem: e.target.value})} className="w-full bg-white dark:bg-[#111] border border-gray-300 dark:border-gray-800 rounded-xl px-4 py-3" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Design Approach</label>
                  <textarea rows={3} value={formData.designApproach} onChange={e => setFormData({...formData, designApproach: e.target.value})} className="w-full bg-white dark:bg-[#111] border border-gray-300 dark:border-gray-800 rounded-xl px-4 py-3" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Development Approach</label>
                  <textarea rows={3} value={formData.devApproach} onChange={e => setFormData({...formData, devApproach: e.target.value})} className="w-full bg-white dark:bg-[#111] border border-gray-300 dark:border-gray-800 rounded-xl px-4 py-3" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Challenge</label>
                  <textarea rows={3} value={formData.challenges} onChange={e => setFormData({...formData, challenges: e.target.value})} className="w-full bg-white dark:bg-[#111] border border-gray-300 dark:border-gray-800 rounded-xl px-4 py-3" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Solution</label>
                  <textarea rows={3} value={formData.solution} onChange={e => setFormData({...formData, solution: e.target.value})} className="w-full bg-white dark:bg-[#111] border border-gray-300 dark:border-gray-800 rounded-xl px-4 py-3" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Screenshots (newline separated URLs)</label>
                  <textarea rows={4} value={formData.screenshots} onChange={e => setFormData({...formData, screenshots: e.target.value})} className="w-full bg-white dark:bg-[#111] border border-gray-300 dark:border-gray-800 rounded-xl px-4 py-3" placeholder="https://example.com/image1.jpg&#10;https://example.com/image2.jpg" />
                </div>
              </div>
            </div>

            <button disabled={submitting} className="w-full bg-black text-white dark:bg-white dark:text-black font-bold py-4 px-6 rounded-xl hover:opacity-80 transition-opacity flex justify-center items-center gap-2">
              {submitting ? <Loader2 className="animate-spin" /> : <>{editingId ? <Pencil size={20} /> : <Plus size={20} />} {editingId ? "Save Changes" : "Add Project"}</>}
            </button>
          </form>
        </div>

        {/* Existing Projects */}
        <div>
          <h2 className="text-xl font-bold mb-6">Uploaded Projects</h2>
          <div className="space-y-4">
            {projects.length === 0 ? (
              <p className="text-gray-500">No projects uploaded yet.</p>
            ) : (
              projects.map(p => (
                <div key={p.id} className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 p-4 rounded-xl flex justify-between items-center">
                  <div>
                    <h3 className="font-bold">{p.title}</h3>
                    <p className="text-xs text-gray-500">{p.category} • {p.year || 'N/A'}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => handleEdit(p)} className="p-2 text-gray-500 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                      <Pencil size={20} />
                    </button>
                    <button onClick={() => handleDelete(p.id)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
