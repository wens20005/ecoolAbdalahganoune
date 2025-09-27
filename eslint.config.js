import js from '@eslint/js'
import globals from 'globals'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'

export default [
  { ignores: ['dist'] },
  {
    files: ['fix-eslint-warnings.js'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.node,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    rules: {
      'no-undef': 'off'
    }
  },
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    settings: { react: { version: '18.2' } },
    plugins: {
      react,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...react.configs.recommended.rules,
      ...react.configs['jsx-runtime'].rules,
      ...reactHooks.configs.recommended.rules,
      'react/jsx-no-target-blank': 'off',
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
      // Disable prop-types validation since we're in a learning environment
      'react/prop-types': 'off',
      // Disable react-in-jsx-scope since React 17+ doesn't require React import
      'react/react-in-jsx-scope': 'off',
      // Allow unused variables in function parameters (common in React)
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      // Allow unescaped entities for better readability
      'react/no-unescaped-entities': 'warn',
      // Allow unknown properties for educational purposes
      'react/no-unknown-property': 'warn',
      // Warn instead of error for missing dependencies
      'react-hooks/exhaustive-deps': 'warn',
      // Allow control characters in regex for security scanning
      'no-control-regex': 'off',
      // Allow useless catch for error handling patterns
      'no-useless-catch': 'warn'
    },
  },
]