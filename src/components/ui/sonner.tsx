"use client"

import { toast } from "sonner"
import { CheckCircle, XCircle, AlertTriangle } from "lucide-react"

const baseToast = (
  message: string,
  description?: string,
  icon?: React.ReactNode
) => {
  const id = toast(message, {
    description,
    icon,
    duration: 5000,
    dismissible: true,
    position: "top-center",
    action: {
      label: "Close",
      onClick: () => toast.dismiss(id),
    },
  })
}

export const successToast = (message: string, description?: string) =>
  baseToast(message, description, <CheckCircle size={20} className="text-success-text mx-2" />)

export const errorToast = (message: string, description?: string) =>
  baseToast(message, description, <XCircle size={20} className="text-danger-text" />)

export const warningToast = (message: string, description?: string) =>
  baseToast(message, description, <AlertTriangle size={20} className="text-warning-text" />)
