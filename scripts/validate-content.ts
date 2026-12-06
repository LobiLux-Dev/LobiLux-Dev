import { validateContent } from '../src/lib/validation/content';

const result = validateContent();

for (const warning of result.warnings) {
  console.warn(`warning: ${warning}`);
}

for (const error of result.errors) {
  console.error(`error: ${error}`);
}

if (!result.ok) {
  process.exit(1);
}

console.log(
  `Content validation passed (${result.warnings.length} warning${
    result.warnings.length === 1 ? '' : 's'
  }).`,
);
