const fs = require('fs');
const path = require('path');
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
// A sentimental farewell to the tech clutter holding life together.
fs.writeFileSync(path.join(outDir, 'entry.txt'), "Tell my charger I loved him. Tell the group chat the password was 'password123' all along. And tell my human: the 47 open tabs were load-bearing.\n");
