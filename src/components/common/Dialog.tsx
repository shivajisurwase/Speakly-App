"use client"

import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog as DialogPrimitive,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { CircleCheck, CircleX } from "lucide-react";
import { cn } from "@/lib/utils";

interface CommonDialogProps {
  title?: string;
  description?: string;
  children?: ReactNode;
  footer?: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm?: () => void;
  variant?: "default" | "destructive" | "outline" | "secondary" | "success" | "primary" | "purple";
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Extra classes for the dialog box, e.g. a wider max width. */
  className?: string;
}

function Dialog({
  title = "Dialog Title",
  description,
  children,
  footer,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  variant = "primary",
  open,
  onOpenChange,
  className,
}: CommonDialogProps) {
  return (
    <DialogPrimitive
      open={open}
      onOpenChange={onOpenChange}
      modal={true}
    >
      <DialogContent
        className={cn("sm:max-w-md p-0 overflow-hidden gap-0 [&>button:last-of-type]:hidden", className)}
        onPointerDownOutside={(event) => {
          event.preventDefault();
        }}
      >
        <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-surface-sunken">
          <div>
            <DialogTitle className="text-sm font-semibold text-foreground">{title}</DialogTitle>
            {description && (
              <DialogDescription className="text-[10px] text-muted-foreground uppercase tracking-wider">
                {description}
              </DialogDescription>
            )}
          </div>
          <DialogClose className="rounded-sm p-1 opacity-70 hover:opacity-100 transition-opacity focus:outline-none">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18" /><path d="M6 6l12 12" />
            </svg>
            <span className="sr-only">Close</span>
          </DialogClose>
        </div>

        <div className="px-5 py-4">{children}</div>

        <DialogFooter className="sm:justify-center px-5 pb-4">
          {footer ? (
            footer
          ) : (
            <>
              <DialogClose asChild>
                <Button icon={<CircleX/>} size="sm" variant="outline">
                  {cancelLabel}
                </Button>
              </DialogClose>
              <Button size="sm" icon={<CircleCheck />} variant={variant} onClick={onConfirm}>
                {confirmLabel}
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </DialogPrimitive>
  );
}

export default Dialog;
