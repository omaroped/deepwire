"use client"

/* ============================================================
   P04-B1 — token-law fix (inventory #71, worst-10 #1): this was the
   only shadcn-token file in the tree (`bg-primary`/`bg-input` + banned
   `dark:` variants). It now uses the platform's CSS-var tokens
   directly (globals.css law: "All colors are CSS variables; dark:
   variants are banned") — the tokens themselves are theme-aware, so
   paper and terminal both render on-palette with zero dark: rules.
   RTL: the thumb slide mirrors via the rtl: variant (the Radix root
   is direction-neutral; translate-x is physical).
   ============================================================ */

import * as React from "react"
import * as SwitchPrimitive from "@radix-ui/react-switch"

import { cn } from "@/lib/utils"

function Switch({
  className,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "peer inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:border-[var(--accent)] focus-visible:ring-[3px] focus-visible:ring-[var(--accent-tint)] disabled:cursor-not-allowed disabled:opacity-50",
        "data-[state=checked]:bg-[var(--accent)] data-[state=unchecked]:bg-[var(--ink-3)]",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block size-4 rounded-full bg-[var(--card)] shadow-sm ring-0 transition-transform",
          "data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0",
          "rtl:data-[state=checked]:-translate-x-[calc(100%-2px)] rtl:data-[state=unchecked]:translate-x-0"
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
