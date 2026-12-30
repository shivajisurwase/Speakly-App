"use client"

import { useState, type ReactNode } from 'react';
import { HexAlphaColorPicker, HexColorInput, HexColorPicker } from 'react-colorful';
import { Check, Copy } from 'lucide-react';
import { toast } from 'sonner';
import { _copyText } from '@/lib/plugins';
import { cn } from '@/lib/utils';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { InfoTooltip } from '@/components/common/InfoTooltip';

interface ColorSwatchPickerProps {
  label: string;
  hexValue: string;
  /** Always receives a 6-digit hex; `alpha` is the current (or newly picked) opacity, 0–1. */
  onChange: (hex: string, alpha: number) => void;
  /** Opacity 0–1. When set, the picker shows an opacity bar; leave unset for hex-only colours. */
  alpha?: number;
  className?: string;
  /** Input-height row (swatch + hex field) for use inside forms; the label is only used for screen readers. */
  compact?: boolean;
  /** Extra control at the end of the compact row, e.g. a reset button. */
  trailing?: ReactNode;
  /** Optional help text, shown on hover of an info icon beside the copy button. */
  description?: string;
}

const alphaToHex = (alpha: number) =>
  Math.round(Math.min(Math.max(alpha, 0), 1) * 255)
    .toString(16)
    .padStart(2, '0');

// Shows transparency on the swatch: the colour is layered over a checkerboard.
const CHECKERBOARD = 'repeating-conic-gradient(#cbd5e1 0% 25%, #ffffff 0% 50%) 50% / 10px 10px';

export function ColorSwatchPicker({ label, hexValue, onChange, alpha, className, compact, trailing, description }: ColorSwatchPickerProps) {
  const [copied, setCopied] = useState(false);
  const hasAlpha = alpha !== undefined;
  const currentAlpha = alpha ?? 1;
  const hex = hexValue.slice(0, 7);
  const hexWithAlpha = `${hex}${alphaToHex(currentAlpha)}`;

  const handleHexChange = (next: string) => onChange(next, currentAlpha);

  // react-colorful emits #RRGGBB when fully opaque, #RRGGBBAA otherwise; split it back into hex + alpha.
  const handleAlphaPick = (next: string) => {
    const picked = next.length === 9 ? parseInt(next.slice(7), 16) / 255 : 1;
    onChange(next.slice(0, 7), Math.round(picked * 100) / 100);
  };

  const swatchStyle = hasAlpha
    ? { background: `linear-gradient(${hexWithAlpha}, ${hexWithAlpha}), ${CHECKERBOARD}` }
    : { backgroundColor: hexValue };

  const picker = (
    <div className="flex w-[232px] flex-col gap-3">
      {hasAlpha ? (
        <HexAlphaColorPicker className="color-picker" color={hexWithAlpha} onChange={handleAlphaPick} />
      ) : (
        <HexColorPicker className="color-picker" color={hexValue} onChange={handleHexChange} />
      )}
      <div className="flex items-center gap-2">
        <span className="h-8 w-8 shrink-0 rounded-sm ring-1 ring-inset ring-black/10" style={swatchStyle} />
        <HexColorInput
          color={hexValue}
          onChange={handleHexChange}
          prefixed
          aria-label={`${label} hex value`}
          className="h-8 min-w-0 flex-1 rounded-sm border border-input bg-background px-2.5 font-mono text-xs uppercase text-foreground outline-none focus-visible:ring-1 focus-visible:ring-ring"
        />
        {hasAlpha && (
          <span className="flex h-8 w-14 shrink-0 items-center justify-center rounded-sm border border-input bg-muted/40 text-xs font-semibold tabular-nums text-foreground">
            {Math.round(currentAlpha * 100)}%
          </span>
        )}
      </div>
    </div>
  );

  const handleCopy = () =>
    _copyText(hexValue.toUpperCase())
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1200);
      })
      .catch(() => toast.error('Could not copy to clipboard'));

  const swatchClass = cn(
    'shrink-0 ring-1 ring-inset ring-black/10 transition-shadow',
    'shadow-[inset_0_1px_1px_rgba(255,255,255,0.5),inset_0_-2px_3px_rgba(0,0,0,0.2),0_2px_4px_rgba(0,0,0,0.15)]',
    'hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.5),inset_0_-2px_3px_rgba(0,0,0,0.2),0_4px_8px_rgba(0,0,0,0.2)]',
    'active:shadow-[inset_0_1px_2px_rgba(0,0,0,0.25)]'
  );

  // Rendered inline (not as a component) so PopoverTrigger's `asChild` can attach its ref to the button.
  const swatchTrigger = (size: 'sm' | 'lg') => (
    <button
      type="button"
      title={hexValue}
      className={cn(size === 'lg' ? 'h-11 w-11 rounded-md' : 'h-9 w-9 rounded-sm', swatchClass)}
      style={swatchStyle}
    >
      <span className="sr-only">Pick {label} color</span>
    </button>
  );

  const copyButton = (
    <button
      type="button"
      title={`Copy ${label} color`}
      aria-label={`Copy ${label} color`}
      onClick={handleCopy}
      className="shrink-0 rounded-sm p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
    >
      {copied ? <Check className="h-3.5 w-3.5 text-success-text" /> : <Copy className="h-3.5 w-3.5" />}
    </button>
  );

  const infoIcon = description ? <InfoTooltip content={description} /> : null;

  if (compact) {
    // Same swatch and hex box as the full picker, at input height.
    return (
      <div className={cn('flex w-full items-center gap-2', className)}>
        <Popover>
          <PopoverTrigger asChild>
            {swatchTrigger('sm')}
          </PopoverTrigger>
          <PopoverContent className="w-auto p-3" align="start">
            {picker}
          </PopoverContent>
        </Popover>
        <div className="flex h-9 min-w-0 flex-1 items-center rounded-sm border border-input bg-background pr-1 focus-within:ring-1 focus-within:ring-ring">
          <HexColorInput
            color={hexValue}
            onChange={handleHexChange}
            prefixed
            aria-label={`${label} hex value`}
            className="h-full min-w-0 flex-1 bg-transparent px-2.5 font-mono text-xs uppercase text-foreground outline-none"
          />
          {trailing}
          {copyButton}
          {infoIcon}
        </div>
      </div>
    );
  }

  return (
    <div className={cn('flex w-full items-center gap-3 rounded-md border border-border/60 bg-card p-3', className)}>
      <Popover>
        <PopoverTrigger asChild>
          {swatchTrigger('lg')}
        </PopoverTrigger>
        <PopoverContent className="w-auto p-3" align="start">
          {picker}
        </PopoverContent>
      </Popover>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-1">
          <span className="truncate text-sm font-semibold text-foreground">{label}</span>
          <div className="flex shrink-0 items-center">
            {copyButton}
            {infoIcon}
          </div>
        </div>
        <HexColorInput
          color={hexValue}
          onChange={handleHexChange}
          prefixed
          aria-label={`${label} hex value`}
          className="mt-1.5 h-8 w-full rounded-sm border border-input bg-background px-2.5 font-mono text-xs uppercase text-foreground outline-none focus-visible:ring-1 focus-visible:ring-ring"
        />
      </div>
    </div>
  );
}
