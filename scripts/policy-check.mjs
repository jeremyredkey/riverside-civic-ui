#!/usr/bin/env node
/**
 * Riverside Civic UI — automated citywide design policy checks.
 * See CITYWIDE_DESIGN_POLICY.md §15.
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const CORE = join(ROOT, 'packages/core');
const DOCS = join(ROOT, 'apps/docs/src/pages');

const APPROVED_FONTS = ['Lato', 'Open Sans', 'Font Awesome', 'system-ui', 'sans-serif'];
const APPROVED_BREAKPOINTS = [320, 768, 992, 1200, 1440];
const REQUIRED_COMPONENT_DOCS = [
  'buttons',
  'forms',
  'navigation',
  'accordion',
  'dialog',
  'alerts',
  'tables',
  'breadcrumbs',
  'cards',
  'badges',
  'tabs',
  'pagination',
];

const HEX_COLOR = /#(?:[0-9a-fA-F]{3}){1,2}\b/g;
const RGB_COLOR = /\brgb\s*\(\s*\d+/gi;
const FONT_FAMILY = /font-family\s*:\s*([^;}{]+)/gi;
const GLASS_PATTERN = /backdrop-filter|riv-glass|riv-liquid/i;
const REDUCED_MOTION = /prefers-reduced-motion/i;
const UNPREFIXED_CLASS =
  /\bclass\s*=\s*["'][^"']*\b(btn btn-|btn-primary|btn-default|form-control|container-fluid|col-xs-|col-sm-|col-md-)\b/i;

let errors = [];
let warnings = [];

function walk(dir, exts, files = []) {
  if (!existsSync(dir)) return files;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      if (['node_modules', 'dist', '.astro', '.tools'].includes(entry)) continue;
      walk(full, exts, files);
    } else if (exts.includes(extname(entry))) {
      files.push(full);
    }
  }
  return files;
}

function checkApprovedFonts() {
  const cssFiles = walk(join(CORE, 'src'), ['.css', '.scss']);
  for (const file of cssFiles) {
    const content = readFileSync(file, 'utf8');
    let match;
    while ((match = FONT_FAMILY.exec(content)) !== null) {
      const families = match[1].split(',').map((f) => f.trim().replace(/['"]/g, ''));
      for (const family of families) {
        if (!family || family.startsWith('var(') || family === 'inherit') continue;
        const approved = APPROVED_FONTS.some((a) =>
          family.toLowerCase().includes(a.toLowerCase()),
        );
        if (!approved) {
          errors.push(`Unapproved font "${family}" in ${relative(ROOT, file)}`);
        }
      }
    }
  }
}

function checkHardCodedColors() {
  const scanDirs = [join(CORE, 'src/scss/components'), join(CORE, 'src/scss/utilities')];
  for (const dir of scanDirs) {
    for (const file of walk(dir, ['.scss'])) {
      const content = readFileSync(file, 'utf8');
      const lines = content.split('\n');
      lines.forEach((line, i) => {
        if (line.includes('--riv-') || line.includes('var(--riv') || line.includes('$riv-')) return;
        if (line.trim().startsWith('//') || line.trim().startsWith('*')) return;
        for (const hex of line.match(HEX_COLOR) || []) {
          if (['#fff', '#ffffff', '#000', '#000000', 'transparent'].includes(hex.toLowerCase()))
            continue;
          errors.push(
            `Hard-coded color ${hex} at ${relative(ROOT, file)}:${i + 1} (use tokens)`,
          );
        }
        if (RGB_COLOR.test(line)) {
          errors.push(`Hard-coded rgb() at ${relative(ROOT, file)}:${i + 1} (use tokens)`);
        }
      });
    }
  }
}

function checkUnprefixedClasses() {
  const htmlLike = walk(join(ROOT, 'apps/docs/src'), ['.astro', '.html', '.md']);
  htmlLike.push(...walk(join(ROOT, 'examples'), ['.html', '.md']));
  for (const file of htmlLike) {
    const content = readFileSync(file, 'utf8');
    if (file.includes('bootstrap-3-compatibility')) continue;
    if (UNPREFIXED_CLASS.test(content)) {
      warnings.push(`Possible unprefixed public class heuristic in ${relative(ROOT, file)}`);
    }
  }
}

function checkRegistryCompleteness() {
  const registryPath = join(CORE, 'component-registry.json');
  if (!existsSync(registryPath)) {
    errors.push('Missing packages/core/component-registry.json');
    return;
  }
  const registry = JSON.parse(readFileSync(registryPath, 'utf8'));
  if (!registry.components?.length) {
    errors.push('Component registry is empty');
  }
  const componentsIndex = join(DOCS, 'components/index.md');
  if (!existsSync(componentsIndex)) {
    errors.push('Missing apps/docs component index');
    return;
  }
  const indexContent = readFileSync(componentsIndex, 'utf8');
  for (const slug of REQUIRED_COMPONENT_DOCS) {
    if (!indexContent.includes(slug)) {
      errors.push(`Component "${slug}" not listed in components index`);
    }
    const docPath = join(DOCS, `components/${slug}.md`);
    if (!existsSync(docPath)) {
      errors.push(`Missing docs page for component "${slug}"`);
    }
  }
  const interactive = registry.interactiveComponents || [];
  for (const entry of interactive) {
    if (!entry.a11yDoc) {
      warnings.push(`Interactive component "${entry.id}" missing a11yDoc flag in registry`);
    }
  }
}

function checkGlassFallbacks() {
  const glassToken = join(CORE, 'src/scss/tokens/_glass.scss');
  if (!existsSync(glassToken)) {
    errors.push('Missing glass token definitions');
    return;
  }
  const content = readFileSync(glassToken, 'utf8');
  if (!GLASS_PATTERN.test(content)) {
    warnings.push('Glass tokens may not define backdrop-filter patterns');
  }
  if (!content.includes('--riv-glass-bg')) {
    warnings.push('Glass tokens may lack opaque fallback values');
  }
  if (!existsSync(join(DOCS, 'foundations/liquid-civic.md'))) {
    errors.push('Missing liquid-civic foundation documentation');
  }
}

function checkBreakpoints() {
  const configFile = join(CORE, 'src/scss/settings/_config.scss');
  if (!existsSync(configFile)) {
    errors.push('Missing packages/core settings/_config.scss');
    return;
  }
  const content = readFileSync(configFile, 'utf8');
  for (const bp of APPROVED_BREAKPOINTS) {
    if (!content.includes(String(bp))) {
      errors.push(`Approved breakpoint ${bp}px not found in settings/_config.scss`);
    }
  }
}

function checkReducedMotion() {
  const motionFiles = walk(join(CORE, 'src'), ['.css', '.scss']);
  let hasReducedMotion = false;
  for (const file of motionFiles) {
    if (REDUCED_MOTION.test(readFileSync(file, 'utf8'))) {
      hasReducedMotion = true;
      break;
    }
  }
  if (!hasReducedMotion) {
    errors.push('No prefers-reduced-motion handling found in packages/core/src');
  }
  if (!existsSync(join(DOCS, 'foundations/motion.md'))) {
    errors.push('Missing motion foundation documentation');
  }
}

function checkDrupalExamples() {
  const yml = join(ROOT, 'examples/drupal/riverside_civic_ui.libraries.yml');
  if (!existsSync(yml)) {
    errors.push('Missing examples/drupal/riverside_civic_ui.libraries.yml');
  }
}

console.log('Riverside Civic UI — policy:check\n');

checkApprovedFonts();
checkHardCodedColors();
checkUnprefixedClasses();
checkRegistryCompleteness();
checkGlassFallbacks();
checkBreakpoints();
checkReducedMotion();
checkDrupalExamples();

if (warnings.length) {
  console.log('Warnings:');
  warnings.forEach((w) => console.log(`  ⚠ ${w}`));
  console.log('');
}

if (errors.length) {
  console.error('Policy violations:');
  errors.forEach((e) => console.error(`  ✗ ${e}`));
  process.exit(1);
}

console.log('✓ All policy checks passed.');
process.exit(0);
