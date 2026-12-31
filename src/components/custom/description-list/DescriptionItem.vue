<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'

const props = defineProps<{
    class?: HTMLAttributes['class']
    /** The term. Use the `label` slot for markup. */
    label?: string
    /** A muted line under the term. */
    hint?: string
    /** Classes for the value, such as `font-semibold` or `tabular-nums`. */
    valueClass?: HTMLAttributes['class']
}>()
</script>

<template>
    <div
        data-slot="description-item"
        :class="cn('flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 [[data-divided]>&]:py-3', props.class)"
    >
        <dt class="min-w-0" :class="hint ? '' : 'text-muted-foreground'">
            <slot name="label">{{ label }}</slot>
            <span v-if="hint" class="block text-muted-foreground">{{ hint }}</span>
        </dt>
        <dd :class="cn('min-w-0 text-right', valueClass)">
            <slot />
        </dd>
    </div>
</template>
