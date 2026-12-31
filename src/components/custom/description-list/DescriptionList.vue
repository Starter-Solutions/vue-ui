<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'

const props = defineProps<{
    class?: HTMLAttributes['class']
    /** Separates the rows with lines instead of spacing. */
    divided?: boolean
}>()
</script>

<template>
    <dl
        data-slot="description-list"
        :data-divided="divided || undefined"
        :class="cn('flex flex-col text-sm', divided ? 'divide-y' : 'gap-2', props.class)"
    >
        <slot />
    </dl>
</template>
