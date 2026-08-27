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
  // If it's bg-blue-600, it should have text-white unconditionally.
  { search: /bg-blue-600 text-black dark:text-white/g, replace: "bg-blue-600 text-white" },
  { search: /bg-blue-700 text-black dark:text-white/g, replace: "bg-blue-700 text-white" },
  { search: /bg-blue-500 text-black dark:text-white/g, replace: "bg-blue-500 text-white" },
  { search: /bg-gray-800 text-black dark:text-white/g, replace: "bg-gray-800 text-white" },
  { search: /bg-black text-black dark:text-white/g, replace: "bg-black text-white" },
  // And for hover on buttons with blue bg
  { search: /hover:bg-blue-600 hover:text-black dark:hover:text-white/g, replace: "hover:bg-blue-600 hover:text-white" },
  { search: /hover:bg-blue-500 hover:text-black dark:hover:text-white/g, replace: "hover:bg-blue-500 hover:text-white" },
  { search: /group-hover:bg-blue-600 group-hover:border-blue-500 group-hover:text-black dark:hover:text-white/g, replace: "group-hover:bg-blue-600 group-hover:border-blue-500 group-hover:text-white" },
  { search: /group-hover:text-black dark:hover:text-white transition-colors/g, replace: "group-hover:text-black dark:group-hover:text-white transition-colors" },
  { search: /group-hover:text-white/g, replace: "group-hover:text-black dark:group-hover:text-white" } // Need to be careful here...
];

files.forEach(file => {
  if (!fs.existsSync(file)) return;
  let content = fs.readFileSync(file, 'utf-8');
  let original = content;
  
  fixes.forEach(({ search, replace }) => {
    content = content.replace(search, replace);
  });
  
  // Custom manual fixes
  content = content.replace(/bg-blue-600 group-hover:border-blue-500 group-hover:text-black dark:group-hover:text-white/g, "bg-blue-600 group-hover:border-blue-500 group-hover:text-white");
  
  if (content !== original) {
    fs.writeFileSync(file, content);
    console.log(`Fixed blue texts ${file}`);
  }
});
