// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2024-04-03',
    devtools: { enabled: true },

    modules: ['@nuxtjs/tailwindcss'],

    runtimeConfig: {
        // Private keys (only available server-side)
        // Public keys that are exposed to the client
        public: {
            apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:3001',
        },
    },

    app: {
        head: {
            title: 'Coop Rouen Bio - Commandes',
            meta: [
                { charset: 'utf-8' },
                { name: 'viewport', content: 'width=device-width, initial-scale=1' },
                { name: 'description', content: 'Gestion des commandes de La Coop RouenBio' },
            ],
        },
    },
});
