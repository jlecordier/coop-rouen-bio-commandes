module.exports = {
    root: true,
    env: {
        node: true,
        es2021: true,
    },
    extends: ['eslint:recommended', 'plugin:@typescript-eslint/recommended', 'prettier'],
    parser: '@typescript-eslint/parser',
    parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
    },
    plugins: ['@typescript-eslint'],
    rules: {
        '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
        '@typescript-eslint/no-explicit-any': 'warn',
        // Use template strings instead of string concatenation
        'prefer-template': 'error',
        // Always use curly braces for control statements
        curly: ['error', 'all'],
        // No var, force const when possible
        'no-var': 'error',
        'prefer-const': 'error',
        // Prefer arrow callbacks
        'prefer-arrow-callback': 'error',
        // Strict mode - 'safe' mode requires strict mode where appropriate (not needed in modules)
        strict: ['error', 'safe'],
    },
    ignorePatterns: ['node_modules/', 'dist/', 'build/', '.nuxt/', '.output/', 'coverage/'],
    overrides: [
        {
            files: ['*.vue'],
            parser: 'vue-eslint-parser',
            parserOptions: {
                parser: '@typescript-eslint/parser',
                ecmaVersion: 'latest',
                sourceType: 'module',
            },
            extends: ['plugin:vue/vue3-recommended', 'prettier'],
            rules: {
                'vue/multi-word-component-names': 'off',
            },
            globals: {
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
    ],
};
