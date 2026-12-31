<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { Button } from '@/components/base/button'
import { Input } from '@/components/base/input'
import { cn } from '@/lib/utils'

const props = withDefaults(
    defineProps<{
        /** A `#rrggbb` color, or `null` to use `fallback`. */
        modelValue?: string | null
        /** The color in effect without a value, such as an inherited or default color. */
        fallback?: string
        /** The text input's id, for a `FieldLabel`. The swatch gets `<id>-picker`. */
        id?: string
        /** Accessible name of the swatch. */
        label?: string
        placeholder?: string
        disabled?: boolean
        resetLabel?: string
        class?: HTMLAttributes['class']
    }>(),
    { modelValue: null, fallback: '#000000', resetLabel: 'Reset' },
)

const emit = defineEmits<{ 'update:modelValue': [value: string | null] }>()
</script>

<template>
    <div data-slot="color-field" :class="cn('flex items-center gap-2', props.class)">
        <input
            :id="id ? `${id}-picker` : undefined"
            type="color"
            class="h-9 w-12 shrink-0 cursor-pointer rounded-md border border-input bg-transparent p-1 shadow-xs outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed [&::-moz-color-swatch]:rounded-sm [&::-moz-color-swatch]:border-0 [&::-webkit-color-swatch]:rounded-sm [&::-webkit-color-swatch]:border-0 [&::-webkit-color-swatch-wrapper]:p-0"
            :aria-label="label"
            :disabled="disabled"
            :value="modelValue || fallback"
            @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        >
        <Input
            :id="id"
            :model-value="modelValue ?? ''"
            pattern="#[0-9a-fA-F]{6}"
            :placeholder="placeholder ?? fallback"
            :disabled="disabled"
            @update:model-value="emit('update:modelValue', String($event).trim() || null)"
        />
        <Button
            v-if="modelValue"
            type="button"
            variant="link"
            class="h-auto shrink-0 p-0"
            :disabled="disabled"
            @click="emit('update:modelValue', null)"
        >
            {{ resetLabel }}
        </Button>
    </div>
</template>
