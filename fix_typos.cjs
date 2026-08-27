const fs = require('fs');
const files = [
  "src/components/Navbar.tsx",
  "src/components/Footer.tsx",
  "src/components/Hero.tsx",
  "src/components/Stats.tsx",
  "src/components/About.tsx",
  "src/components/Skills.tsx",
  "src/components/Projects.tsx",
  "src/components/Services.tsx",
  "src/components/Process.tsx",
  "src/components/WhyWorkWithMe.tsx",
  "src/components/Contact.tsx",
  "src/pages/ProjectDetail.tsx",
  "src/pages/Admin.tsx"
];

const fixes = [
  { search: /hover:text-black dark:text-white/g, replace: "hover:text-black dark:hover:text-white" },
  { search: /group-hover:text-black dark:text-white/g, replace: "group-hover:text-black dark:group-hover:text-white" },
  { search: /hover:text-black dark:hover:text-black dark:text-white/g, replace: "hover:text-black dark:hover:text-white" },
  { search: /bg-black border-black text-black dark:text-white dark:bg-white dark:border-white dark:text-black/g, replace: "bg-black border-black text-white dark:bg-white dark:border-white dark:text-black" },
  { search: /hover:bg-blue-600 hover:text-black dark:hover:text-white/g, replace: "hover:bg-blue-600 hover:text-white" },
  { search: /hover:bg-blue-500 dark:hover:text-black dark:text-white/g, replace: "dark:hover:bg-blue-500 dark:hover:text-white" }
];

files.forEach(file => {
  if (!fs.existsSync(file)) return;
  let content = fs.readFileSync(file, 'utf-8');
  let original = content;
  
  fixes.forEach(({ search, replace }) => {
    content = content.replace(search, replace);
  });
  
  if (content !== original) {
    fs.writeFileSync(file, content);
    console.log(`Fixed typos in ${file}`);
  }
});
