/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard-scss'],
  ignoreFiles: ['**/dist/**', '**/.astro/**', '**/.tools/**', '**/node_modules/**'],
  rules: {
    'selector-class-pattern': [
      '^riv-([a-z0-9]+(-[a-z0-9]+)*)?$',
      {
        message: 'Public classes must use the riv- prefix (citywide design policy).',
      },
    ],
    'custom-property-pattern': [
      '^riv-',
      {
        message: 'CSS custom properties must use the --riv- prefix.',
      },
    ],
    'scss/at-import-no-partial-leading-underscore': null,
  },
};
