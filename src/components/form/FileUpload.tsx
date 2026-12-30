"use client"

import * as React from "react";
import { cn } from "@/lib/utils";
import { UploadCloud, X, FileText, Image, File } from "lucide-react";
import { Button } from "@/components/ui/button";

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

function getFileIcon(file: File): React.ReactNode {
  const type = file.type;
  if (type.startsWith("image/")) return <Image className="h-4 w-4 text-info-text" />;
  if (type === "application/pdf") return <FileText className="h-4 w-4 text-danger-text" />;
  return <File className="h-4 w-4 text-muted-foreground" />;
}

export interface FileUploadProps {
  accept?: string;
  multiple?: boolean;
  maxSize?: number;
  disabled?: boolean;
  className?: string;
  onChange?: (files: File[]) => void;
  showFileList?: boolean;
  label?: string;
  description?: string;
}

export function FileUpload({
  accept,
  multiple = false,
  maxSize = 10 * 1024 * 1024,
  disabled = false,
  className,
  onChange,
  showFileList = true,
  label,
  description,
}: FileUploadProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [files, setFiles] = React.useState<File[]>([]);
  const [isDragging, setIsDragging] = React.useState(false);
  const [errors, setErrors] = React.useState<string[]>([]);

  const validate = (incoming: File[]): { valid: File[]; errors: string[] } => {
    const valid: File[] = [];
    const errs: string[] = [];

    incoming.forEach((file) => {
      if (file.size > maxSize) {
        errs.push(`"${file.name}" exceeds the ${formatBytes(maxSize)} limit.`);
      } else {
        valid.push(file);
      }
    });

    return { valid, errors: errs };
  };

  const addFiles = (incoming: File[]) => {
    const { valid, errors: errs } = validate(incoming);
    const next = multiple ? [...files, ...valid] : valid.slice(0, 1);
    setFiles(next);
    setErrors(errs);
    onChange?.(next);
  };

  const removeFile = (index: number) => {
    const next = files.filter((_, i) => i !== index);
    setFiles(next);
    setErrors([]);
    onChange?.(next);
    if (inputRef.current) inputRef.current.value = "";
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files ?? []);
    if (selected.length) addFiles(selected);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;
    const dropped = Array.from(e.dataTransfer.files);
    if (dropped.length) addFiles(dropped);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const openPicker = () => {
    if (!disabled) inputRef.current?.click();
  };

  return (
    <div className={cn("space-y-2", className)}>
      {label && (
        <p className="text-sm font-medium text-foreground">{label}</p>
      )}

      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-label="Upload file"
        onClick={openPicker}
        onKeyDown={(e) => e.key === "Enter" && openPicker()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={cn(
          "flex flex-col items-center justify-center gap-2 rounded-sm border-2 border-dashed px-4 py-6 text-center transition-colors cursor-pointer",
          isDragging
            ? "border-primary bg-primary/5"
            : "border-border hover:border-primary/50 hover:bg-muted/40",
          disabled && "cursor-not-allowed opacity-50 hover:border-border hover:bg-transparent",
        )}
      >
        <UploadCloud className={cn("h-8 w-8", isDragging ? "text-primary" : "text-muted-foreground")} />
        <div className="space-y-0.5">
          <p className="text-sm font-medium text-foreground">
            Drag & drop or{" "}
            <span className="text-primary underline-offset-2 hover:underline">browse</span>
          </p>
          {description ? (
            <p className="text-xs text-muted-foreground">{description}</p>
          ) : (
            <p className="text-xs text-muted-foreground">
              {accept ? `Accepted: ${accept}` : "All file types accepted"}
              {" · "}Max {formatBytes(maxSize)}
            </p>
          )}
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={handleInputChange}
        className="sr-only"
      />

      {errors.map((err, i) => (
        <p key={i} className="text-xs text-destructive">{err}</p>
      ))}

      {showFileList && files.length > 0 && (
        <ul className="space-y-1.5">
          {files.map((file, i) => (
            <li
              key={i}
              className="flex items-center gap-2 rounded-sm border bg-muted/40 px-3 py-2 text-sm"
            >
              {getFileIcon(file)}
              <span className="flex-1 truncate text-foreground">{file.name}</span>
              <span className="shrink-0 text-xs text-muted-foreground">{formatBytes(file.size)}</span>
              {!disabled && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-5 w-5 shrink-0 hover:text-destructive"
                  onClick={(e) => { e.stopPropagation(); removeFile(i); }}
                  aria-label={`Remove ${file.name}`}
                >
                  <X className="h-3.5 w-3.5" />
                </Button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
