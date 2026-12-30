"use client"

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';
import { X } from 'lucide-react';

interface ConfirmDialogProps {
  title?: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'success' | 'primary' | 'purple';
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  loading?: boolean;
}

export function ConfirmDialog({
  title = 'Are you sure?',
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  variant = 'destructive',
  open,
  onOpenChange,
  loading = false,
}: ConfirmDialogProps) {
  const handleCancel = () => onOpenChange?.(false);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm p-0 overflow-hidden gap-0 [&>button:last-of-type]:hidden">
        <div className="flex items-start justify-between px-5 pt-5 pb-3">
          <div className="flex flex-col gap-1">
            <DialogTitle className="text-base font-semibold text-foreground leading-tight">
              {title}
            </DialogTitle>
            {description && (
              <p className="text-sm text-muted-foreground leading-snug">{description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={handleCancel}
            className="ml-3 mt-0.5 rounded-sm p-1 text-muted-foreground hover:text-foreground hover:bg-accent transition-colors flex-shrink-0"
          >
            <X size={16} />
            <span className="sr-only">Close</span>
          </button>
        </div>

        <div className="flex items-center justify-end gap-2 px-5 py-4 border-t border-border">
          <Button size="sm" variant="outline" onClick={handleCancel}>
            {cancelLabel}
          </Button>
          <Button size="sm" variant={variant} onClick={onConfirm} loading={loading} disabled={loading}>
            {confirmLabel}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
