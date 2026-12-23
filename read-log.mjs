import fs from 'fs';
const txt = fs.readFileSync('admin-res.txt', 'utf8');
const lines = txt.split('\n').filter(l => !l.includes('node_modules') && l.trim());
console.log(lines.join('\n').substring(0, 2500));
