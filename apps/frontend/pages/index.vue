<template>
    <div class="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
        <div class="container mx-auto px-4 py-16">
            <div class="max-w-4xl mx-auto">
                <h1 class="text-5xl font-bold text-center mb-8 text-green-800">Coop Rouen Bio</h1>
                <p class="text-xl text-center mb-12 text-gray-700">Gestion des commandes</p>

                <div class="bg-white rounded-lg shadow-xl p-8 mb-8">
                    <h2 class="text-2xl font-semibold mb-4 text-gray-800">État du système</h2>

                    <div
                        v-if="loading"
                        class="text-gray-600"
                    >
                        Chargement...
                    </div>

                    <div
                        v-else-if="error"
                        class="text-red-600"
                    >
                        Erreur: {{ error }}
                    </div>

                    <div
                        v-else
                        class="space-y-4"
                    >
                        <div class="flex items-center justify-between p-4 bg-green-50 rounded">
                            <span class="font-medium text-gray-700">Frontend (Nuxt)</span>
                            <span class="text-green-600 font-semibold">✓ Actif</span>
                        </div>

                        <div class="flex items-center justify-between p-4 bg-blue-50 rounded">
                            <span class="font-medium text-gray-700">Backend (NestJS)</span>
                            <span
                                v-if="apiStatus"
                                class="text-green-600 font-semibold"
                                >✓ Connecté</span
                            >
                            <span
                                v-else
                                class="text-red-600 font-semibold"
                                >✗ Déconnecté</span
                            >
                        </div>

                        <div
                            v-if="apiMessage"
                            class="p-4 bg-gray-50 rounded"
                        >
                            <p class="text-sm text-gray-600 mb-1">Message API:</p>
                            <p class="font-medium text-gray-800">{{ apiMessage }}</p>
                        </div>
                    </div>
                </div>

                <div class="grid md:grid-cols-2 gap-6">
                    <div class="bg-white rounded-lg shadow p-6">
                        <h3 class="text-lg font-semibold mb-2 text-gray-800">Technologies</h3>
                        <ul class="space-y-2 text-gray-700">
                            <li>✓ Nuxt 3 (Frontend)</li>
                            <li>✓ NestJS (Backend)</li>
                            <li>✓ SQLite (Database)</li>
                            <li>✓ TypeScript</li>
                            <li>✓ Tailwind CSS</li>
                        </ul>
                    </div>

                    <div class="bg-white rounded-lg shadow p-6">
                        <h3 class="text-lg font-semibold mb-2 text-gray-800">Outils de qualité</h3>
                        <ul class="space-y-2 text-gray-700">
                            <li>✓ ESLint</li>
                            <li>✓ Prettier</li>
                            <li>✓ Vitest (Tests unitaires)</li>
                            <li>✓ Playwright (Tests E2E)</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig();
const loading = ref(true);
const error = ref<string | null>(null);
const apiStatus = ref(false);
const apiMessage = ref('');

onMounted(async () => {
    try {
        const response = await fetch(`${config.public.apiBase}/`);
        if (response.ok) {
            const data = await response.text();
            apiStatus.value = true;
            apiMessage.value = data;
        } else {
            error.value = 'Le backend ne répond pas correctement';
        }
    } catch (e) {
        error.value = 'Impossible de se connecter au backend';
        console.error('API Error:', e);
    } finally {
        loading.value = false;
    }
});
</script>
