import { performance } from 'perf_hooks';

import { ICONS_DIRECTORY, OUTPUT_FILE } from './constants';

import { format } from './formatter';
import { generate } from './generator';
import { logger } from './logger';
import { scan } from './scanner';
import { validate } from './validator';
import { write } from './writer';

function main() {
  const start = performance.now();

  try {
    logger.info('Scanning icons...');

    const icons = scan(ICONS_DIRECTORY);

    logger.success(`Found ${icons.length} SVGs`);

    validate(icons);

    logger.success('Validation passed');

    const generated = generate(icons);

    const formatted = format(generated);

    write(OUTPUT_FILE, formatted);

    logger.success('Generated index.ts');

    const end = performance.now();

    logger.info(`Done in ${(end - start).toFixed(1)}ms`);
  } catch (error) {
    logger.error(error instanceof Error ? error.message : 'Unknown error');

    process.exit(1);
  }
}

main();
