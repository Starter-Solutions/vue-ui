import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as Notice } from "./Notice.vue"

/** Colors for a `Notice`. Each tone also colors the `AlertTitle` and `AlertDescription` inside it. */
export const noticeVariants = cva(
  "*:data-[slot=alert-description]:text-current *:data-[slot=alert-description]:opacity-90",
  {
    variants: {
      tone: {
        info: "border-blue-200 bg-blue-50 text-blue-950",
        success: "border-emerald-200 bg-emerald-50 text-emerald-900",
        warning: "border-amber-200 bg-amber-50 text-amber-950",
        danger: "border-rose-200 bg-rose-50 text-rose-900",
      },
    },
    defaultVariants: {
      tone: "info",
    },
  },
)

export type NoticeVariants = VariantProps<typeof noticeVariants>
