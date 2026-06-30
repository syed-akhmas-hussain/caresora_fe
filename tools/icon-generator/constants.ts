// scripts/icon-generator/constants.ts

import path from 'path';

export const ICONS_DIRECTORY = path.resolve(
  process.cwd(),
  'src/assets/Icons/svg',
);

export const OUTPUT_FILE = path.join(ICONS_DIRECTORY, 'index.ts');

export const VALID_ICON_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*\.svg$/;
