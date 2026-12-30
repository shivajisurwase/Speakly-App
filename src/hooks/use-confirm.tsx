"use client"

import { useState, useRef } from "react"
import { ConfirmDialog } from "@/components/common/ConfirmBox"

interface ConfirmOptions {
  title?: string
  description?: string
  confirmLabel?: string
  cancelLabel?: string
  variant?: "default" | "destructive" | "outline" | "secondary" | "success" | "primary" | "purple"
}

export function useConfirm() {
  const [isOpen, setIsOpen] = useState(false)
  const resolverRef = useRef<((val: boolean) => void) | null>(null)
  const [options, setOptions] = useState<ConfirmOptions>({
    title: "Are you sure?",
    description: undefined,
    confirmLabel: "Confirm",
    cancelLabel: "Cancel",
    variant: "destructive",
  })

  const confirm = (opts?: ConfirmOptions) =>
    new Promise<boolean>((resolve) => {
      setOptions((prev) => ({ ...prev, ...opts }))
      resolverRef.current = resolve
      setIsOpen(true)
    })

  const handleClose = (result: boolean) => {
    if (!resolverRef.current) return
    setIsOpen(false)
    resolverRef.current(result)
    resolverRef.current = null
  }

  const ConfirmationDialog = (
    <ConfirmDialog
      open={isOpen}
      onOpenChange={(open) => { if (!open) handleClose(false) }}
      title={options.title}
      description={options.description}
      confirmLabel={options.confirmLabel}
      cancelLabel={options.cancelLabel}
      variant={options.variant}
      onConfirm={() => handleClose(true)}
    />
  )

  return { confirm, ConfirmationDialog }
}
