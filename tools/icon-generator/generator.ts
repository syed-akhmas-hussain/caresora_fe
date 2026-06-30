// scripts/icon-generator/generator.ts

import { Icon } from './types';
import {
  createExports,
  createHeader,
  createIconType,
  createImports,
} from './templates';

export function generate(icons: Icon[]): string {
  return [
    createHeader(),
    '',
    createImports(icons),
    '',
    createExports(icons),
    '',
    createIconType(icons),
    '',
  ].join('\n');
}
