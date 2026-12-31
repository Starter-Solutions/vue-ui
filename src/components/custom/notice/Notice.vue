<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import type { NoticeVariants } from "."
import { computed } from "vue"
import { alertVariants } from "@/components/base/alert"
import { cn } from "@/lib/utils"
import { noticeVariants } from "."

const props = defineProps<{
  class?: HTMLAttributes["class"]
  tone?: NoticeVariants["tone"]
  /** ARIA role. Defaults to `alert` for the danger tone and `status` otherwise. */
  role?: string
}>()

const role = computed(() => props.role ?? (props.tone === "danger" ? "alert" : "status"))
</script>

<template>
  <div
    data-slot="notice"
    :data-tone="tone ?? 'info'"
    :role="role"
    :class="cn(alertVariants(), noticeVariants({ tone }), props.class)"
  >
    <slot />
  </div>
</template>
