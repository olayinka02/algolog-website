"use client"

import * as Dialog from "@radix-ui/react-dialog"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import { motion } from "framer-motion"
import React from "react"
import { VisuallyHidden } from "@radix-ui/react-visually-hidden"

export default function TopDrawer() {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Button>Open</Button>
      </Dialog.Trigger>

      <Dialog.Portal>
        {/* Backdrop */}
        <Dialog.Overlay className="fixed inset-0 bg-black/40 z-40" />

        {/* Content with framer-motion */}
        <Dialog.Content asChild forceMount>
  <motion.div
    initial={{ y: "-100%" }}
    animate={{ y: 0 }}
    exit={{ y: "-100%" }}
    transition={{ duration: 0.3, ease: "easeInOut" }}
    className="fixed inset-x-0 top-0 h-screen w-full bg-white z-50 flex flex-col rounded-none data-[state=closed]:animate-none"
  >
    {/* Hidden accessible title */}
    <VisuallyHidden>
      <Dialog.Title>Confirmation Drawer</Dialog.Title>
    </VisuallyHidden>

    {/* Top bar with close button */}
    <div className="flex items-center justify-between p-4 border-b">
      <div />
      <Dialog.Close asChild>
        <button
          aria-label="Close"
          className="p-2 rounded-md hover:bg-gray-100"
        >
          <X size={20} />
        </button>
      </Dialog.Close>
    </div>

    {/* Scrollable content area */}
    <div className="p-6 flex-1">
      <h2 className="text-xl font-semibold">Are you absolutely sure?</h2>
      <p className="text-gray-600 mt-2">This action cannot be undone.</p>

      <div className="mt-6">testing</div>
    </div>
  </motion.div>
</Dialog.Content>

      </Dialog.Portal>
    </Dialog.Root>
  )
}
