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
  "src/pages/ProjectDetail.tsx"
];

const fixes = [
  // text-white -> text-black dark:text-white
  { search: /(?<!dark:)text-white(?! dark:text-black)/g, replace: "text-black dark:text-white" },
  // text-gray-300 -> text-gray-600 dark:text-gray-300
  { search: /(?<!dark:)text-gray-300(?! dark:text-gray-600)/g, replace: "text-gray-600 dark:text-gray-300" },
  // text-gray-400 -> text-gray-600 dark:text-gray-400 (if any remain)
  { search: /(?<!dark:)text-gray-400(?! dark:text-gray-600)/g, replace: "text-gray-600 dark:text-gray-400" },
  // hover:text-white -> hover:text-black dark:hover:text-white
  { search: /(?<!dark:)hover:text-white(?! dark:hover:text-black)/g, replace: "hover:text-black dark:hover:text-white" }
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
    console.log(`Fixed ${file}`);
  }
});
