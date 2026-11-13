import { configs, plugins } from 'eslint-config-airbnb-extended';

export default [
  { ignores: ['**/node_modules/', '**/build/', '**/dist/', '**/coverage/'] },
  plugins.stylistic,
  plugins.importX,
  plugins.node,
  plugins.react,
  plugins.reactA11y,
  plugins.reactHooks,
  ...configs.base.recommended, // core Airbnb JS rules
  ...configs.react.recommended, // React / JSX / hooks / a11y rules
  // shortcut: Node rules apply repo-wide; scope to server/** once client/ and server/ exist
  ...configs.node.recommended,
  {
    // package.json has no "type", so .js would otherwise be parsed as CommonJS
    languageOptions: { sourceType: 'module' },
    rules: {
      // React 17+ JSX transform: no `import React` needed in every file
      'react/react-in-jsx-scope': 'off',
      'react/jsx-uses-react': 'off',
    },
    settings: {
      react: {
        version: '19.3.1',
      },
    },
  },
];
