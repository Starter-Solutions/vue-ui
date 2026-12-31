<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'

const props = defineProps<{
    class?: HTMLAttributes['class']
    label: string
    /** The figure. Use the default slot for markup. */
    value?: string | number
}>()
</script>

<template>
    <div
        data-slot="stat-tile"
        :class="cn('flex flex-col justify-between gap-1 rounded-lg border bg-muted/50 p-4', props.class)"
    >
        <dt class="text-sm text-muted-foreground">{{ label }}</dt>
        <dd class="text-right text-2xl font-semibold tabular-nums">
            <slot>{{ value }}</slot>
        </dd>
    </div>
</template>
