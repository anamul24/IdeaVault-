import fs from 'fs';
import { globSync } from 'glob';

const files = globSync('**/*.jsx', { ignore: ['node_modules/**', '.next/**'] });
for (const file of files) {
  let code = fs.readFileSync(file, 'utf8');
  if (code.includes('_Fragment')) {
    code = code.replace(/<_Fragment>/g, '<>');
    code = code.replace(/<\/_Fragment>/g, '</>');
    fs.writeFileSync(file, code);
    console.log('Fixed fragments in', file);
  }
}
