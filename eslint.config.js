import js from '@eslint/js';
import tseslint from '@typescript-eslint/eslint-plugin';
import tsparser from '@typescript-eslint/parser';
import vuePlugin from 'eslint-plugin-vue';
import vueParser from 'vue-eslint-parser';
import prettier from 'eslint-config-prettier';
import globals from 'globals';

export default [
    // Base ESLint recommended rules
    js.configs.recommended,

    // TypeScript files configuration
    {
        files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
        languageOptions: {
            parser: tsparser,
            parserOptions: {
                ecmaVersion: 'latest',
                sourceType: 'module',
            },
            globals: {
                ...globals.node,
                ...globals.es2021,
                // Nuxt globals for config files
                defineNuxtConfig: 'readonly',
            },
        },
        plugins: {
            '@typescript-eslint': tseslint,
        },
        rules: {
            ...tseslint.configs.recommended.rules,
            '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
            '@typescript-eslint/no-explicit-any': 'warn',
            '@typescript-eslint/no-empty-object-type': ['warn', { allowObjectTypes: 'always' }],
            '@typescript-eslint/triple-slash-reference': 'off',
            'prefer-template': 'error',
            curly: ['error', 'all'],
            'no-var': 'error',
            'prefer-const': 'error',
            'prefer-arrow-callback': 'error',
            strict: ['error', 'safe'],
        },
    },

    // Vue files configuration
    {
        files: ['**/*.vue'],
        languageOptions: {
            parser: vueParser,
            parserOptions: {
                parser: tsparser,
                ecmaVersion: 'latest',
                sourceType: 'module',
            },
            globals: {
                ...globals.browser,
                ...globals.es2021,
                // Nuxt 3 auto-imports
                defineNuxtConfig: 'readonly',
                useHead: 'readonly',
                useRuntimeConfig: 'readonly',
                navigateTo: 'readonly',
                ref: 'readonly',
                computed: 'readonly',
                reactive: 'readonly',
                onMounted: 'readonly',
                onUnmounted: 'readonly',
                watch: 'readonly',
                watchEffect: 'readonly',
            },
        },
        plugins: {
            vue: vuePlugin,
        },
        rules: {
            ...vuePlugin.configs['flat/recommended'].rules,
            'vue/multi-word-component-names': 'off',
        },
    },

    // Prettier config - disable conflicting rules
    prettier,

    // Ignore patterns
    {
        ignores: [
            'node_modules/',
            'dist/',
            'build/',
            '.nuxt/',
            '.output/',
            'coverage/',
            '**/node_modules/',
            '**/dist/',
            '**/.nuxt/',
            '**/.output/',
        ],
    },
];
