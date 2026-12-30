"use client"

import { useRef } from 'react';
import { toast } from 'sonner';
import { _fileToBase64 } from '@/lib/plugins';
import { Paperclip, X } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface ImageUploadFieldProps {
  id: string;
  label: string;
  helperText?: string;
  value: string | null;
  onChange: (dataUrl: string | null) => void;
  maxSizeBytes?: number;
  accept?: string;
}

export function ImageUploadField({
  id,
  label,
  helperText,
  value,
  onChange,
  maxSizeBytes,
  accept = 'image/*',
}: ImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (maxSizeBytes && file.size > maxSizeBytes) {
      toast.error(`${label} must be ${Math.round(maxSizeBytes / 1024)} KB or smaller.`);
      e.target.value = '';
      return;
    }
    const base64 = (await _fileToBase64(file)) as string;
    onChange(`data:${file.type};base64,${base64}`);
  };

  const handleClear = () => {
    onChange(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium leading-none block">{label}</label>
      <div className="flex items-center gap-3">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-sm border border-dashed border-border bg-muted/30">
          {value ? (
            <img src={value} alt={label} className="h-full w-full object-contain" />
          ) : (
            <Paperclip className="h-4 w-4 text-muted-foreground" />
          )}
        </div>
        <div className="flex-1 space-y-1">
          <div className="relative">
            <Input
              readOnly
              placeholder="No file selected"
              value={value ? `${label} uploaded` : ''}
              className={value ? 'pr-16 cursor-pointer' : 'pr-9 cursor-pointer'}
              onClick={() => inputRef.current?.click()}
            />
            {value && (
              <button
                type="button"
                onClick={handleClear}
                className="absolute right-9 top-1/2 -translate-y-1/2 text-destructive hover:text-destructive/80"
                aria-label={`Remove ${label}`}
              >
                <X className="h-4 w-4" />
              </button>
            )}
            <label
              htmlFor={id}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground"
            >
              <Paperclip className="h-4 w-4" />
            </label>
            <input
              ref={inputRef}
              id={id}
              type="file"
              accept={accept}
              className="sr-only"
              onChange={handleFileChange}
            />
          </div>
          {helperText && <p className="text-xs text-muted-foreground">{helperText}</p>}
        </div>
      </div>
    </div>
  );
}
