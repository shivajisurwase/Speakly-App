"use client"

import { Controller, type Control } from "react-hook-form"
import { Switch } from "@/components/ui/switch"

interface SwitchFieldProps {
  name: string
  control: Control<any>
  label?: string
  color?: "primary" | "secondary" | "success" | "danger" | "warning" | "info"
  className?: string
}

export const SwitchField = ({ name, control, label, color = "primary", className }: SwitchFieldProps) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <div className={`flex flex-col ${className || ""}`}>
          <Switch
            checked={field.value}
            onCheckedChange={field.onChange}
            label={label}
            color={color}
          />
          {fieldState.error && (
            <p className="text-danger-text text-sm mt-1">{fieldState.error.message}</p>
          )}
        </div>
      )}
    />
  )
}
