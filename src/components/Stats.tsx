import { useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';

export default function Stats() {
  const [statsData, setStatsData] = useState({
    projectsBuilt: "4+",
    technologies: "15+",
    responsive: "100%",
    development: "End-to-End"
  });

  useEffect(() => {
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
    fetchStats();
  }, []);

  const stats = [
    { value: statsData.projectsBuilt, label: "Projects Built" },
    { value: statsData.technologies, label: "Technologies" },
    { value: statsData.responsive, label: "Responsive by Design" },
    { value: statsData.development, label: "Development" },
  ];

  return (
    <section className="border-t border-gray-200 dark:border-gray-900 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-wrap justify-center gap-16 py-12 md:py-16">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center justify-center text-center">
              <span className="text-2xl md:text-3xl font-bold text-[#111111] dark:text-[#f0f0f0] mb-2">{stat.value}</span>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
