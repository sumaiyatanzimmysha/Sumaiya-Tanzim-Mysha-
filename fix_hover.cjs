const fs = require('fs');
const files = [
  "src/components/Contact.tsx",
  "src/components/Footer.tsx",
  "src/components/Projects.tsx"
];

const fixes = [
  { search: /group-hover:text-black dark:hover:text-white/g, replace: "group-hover:text-black dark:group-hover:text-white" },
  { search: /dark:hover:text-black dark:hover:text-white/g, replace: "dark:hover:text-white" },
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
    console.log(`Fixed hover typos in ${file}`);
  }
});
