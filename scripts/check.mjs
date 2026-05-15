import fs from 'fs';
const css = fs.readFileSync('styles.css','utf8');
if (!/transform/i.test(css)) { console.error('transform'); process.exit(1); }
if (!/@keyframes/i.test(css)) { console.error('keyframes'); process.exit(1); }
console.log('ok');
