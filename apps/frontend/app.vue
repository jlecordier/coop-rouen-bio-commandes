<template>
    <div>
        <NuxtPage />
    </div>
</template>

<script setup lang="ts">
useHead({
    titleTemplate: titleChunk => {
        return titleChunk ? `${titleChunk} - Coop Rouen Bio` : 'Coop Rouen Bio - Commandes';
    },
});
</script>
