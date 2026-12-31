<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
</script>

<template>
    <dl data-slot="stat-group" :class="cn('grid grid-cols-2 gap-3 sm:grid-cols-4', props.class)">
        <slot />
    </dl>
</template>
