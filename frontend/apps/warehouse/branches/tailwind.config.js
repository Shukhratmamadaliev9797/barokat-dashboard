const { createGlobPatternsForDependencies } = require('@nx/react/tailwind');
const { join } = require('path');
const { borderRadiusScale } = require(
  join(__dirname, '..', '..', '..', 'tailwind-border-radius.js'),
);

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    join(
      __dirname,
      '{src,pages,components,app}/**/*!(*.stories|*.spec).{ts,tsx,html}',
    ),
    ...createGlobPatternsForDependencies(__dirname),
  ],
  theme: {
    extend: {
      borderRadius: borderRadiusScale,
    },
  },
  plugins: [],
};
