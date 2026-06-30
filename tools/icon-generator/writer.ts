import fs from 'fs';

export function write(file: string, contents: string) {
  fs.writeFileSync(file, contents, 'utf8');
}
