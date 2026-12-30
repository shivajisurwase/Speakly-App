"use client"

import { useCallback, useEffect, useRef, useState } from 'react';
import { Download, ExternalLink, FileX, Maximize2, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { toast } from 'sonner';
import {
  _base64ToFile,
  _bytesToSize,
  _createFilePreview,
  _downloadBlob,
  _getExtensionFromMime,
  _getImageDimensions,
  _handleApi,
  _isImageFile,
  _revokeFilePreview,
} from '@/lib/plugins';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { InlineSpinner } from '@/components/common/Spinner';
import { EmptyState } from '@/components/common/EmptyState';
import { cn, logApiError } from '@/lib/utils';

const MIN_ZOOM = 0.25;
const MAX_ZOOM = 4;
const ZOOM_STEP = 0.25;

const SIGNATURES: [prefix: string, mime: string][] = [
  ['iVBORw0KGgo', 'image/png'],
  ['/9j/', 'image/jpeg'],
  ['R0lGOD', 'image/gif'],
  ['UklGR', 'image/webp'],
  ['PHN2Zy', 'image/svg+xml'],
  ['JVBERi', 'application/pdf'],
];

const detectMime = (base64: string, fallback: string) =>
  base64.startsWith('data:') ? undefined : SIGNATURES.find(([prefix]) => base64.startsWith(prefix))?.[1] ?? fallback;

const fileCache = new Map<string, string>();

type Preview = { file: File; url: string };

export interface FileViewerProps {
  open: boolean;
  onClose: () => void;
  source?: string | null;
  load?: () => Promise<string>;
  cacheKey?: string | null;
  title?: string;
  description?: string;
  fileName?: string;
  fallbackMime?: string;
}

export function FileViewer({
  open,
  onClose,
  source,
  load,
  cacheKey,
  title,
  description,
  fileName,
  fallbackMime = 'image/png',
}: FileViewerProps) {
  const [preview, setPreview] = useState<Preview | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [dimensions, setDimensions] = useState<{ width: number; height: number } | null>(null);
  const [fitWidth, setFitWidth] = useState<number | null>(null);
  const [reloadTick, setReloadTick] = useState(0);
  const requestRef = useRef(0);
  const loadRef = useRef(load);
  loadRef.current = load;

  useEffect(() => {
    setPreview(null);
    setError(false);
    setZoom(1);
    setDimensions(null);
    setFitWidth(null);
    if (!open) return;

    const requestId = ++requestRef.current;
    const isCurrent = () => requestId === requestRef.current;

    const show = (base64: string | null | undefined) => {
      if (!isCurrent()) return;
      if (!base64) {
        setError(true);
        return;
      }
      try {
        const value = base64.trim();
        const file = _base64ToFile(value, 'file', detectMime(value, fallbackMime));
        setPreview({ file, url: _createFilePreview(file) });
        if (_isImageFile(file)) {
          _getImageDimensions(file)
            .then((dims) => isCurrent() && setDimensions({ width: dims.width, height: dims.height }))
            .catch(() => undefined);
        }
      } catch (err) {
        logApiError('[file-viewer] Could not decode file', err);
        setError(true);
      }
    };

    if (source) return show(source);

    const cached = cacheKey ? fileCache.get(cacheKey) : undefined;
    if (cached) return show(cached);

    if (!loadRef.current) return show(null);

    setLoading(true);
    _handleApi(
      loadRef.current(),
      (base64) => {
        if (base64 && cacheKey) fileCache.set(cacheKey, base64);
        show(base64);
      },
      (err) => {
        if (!isCurrent()) return;
        logApiError('[file-viewer] Failed to load file', err);
        setError(true);
      },
      () => {
        if (isCurrent()) setLoading(false);
      }
    );
  }, [open, source, cacheKey, fallbackMime, reloadTick]);

  useEffect(() => {
    if (!preview) return;
    return () => _revokeFilePreview(preview.url);
  }, [preview]);

  const file = preview?.file ?? null;
  const isImage = !!file && _isImageFile(file);
  const isPdf = file?.type === 'application/pdf';
  const ext = file ? _getExtensionFromMime(file.type) || 'bin' : '';

  const zoomBy = useCallback(
    (delta: number) => setZoom((z) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, +(z + delta).toFixed(2)))),
    []
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isImage) return;
    if (e.key === '+' || e.key === '=') zoomBy(ZOOM_STEP);
    else if (e.key === '-') zoomBy(-ZOOM_STEP);
    else if (e.key === '0') setZoom(1);
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (!isImage || !(e.ctrlKey || e.metaKey)) return;
    e.preventDefault();
    zoomBy(e.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP);
  };

  const handleRetry = () => {
    if (cacheKey) fileCache.delete(cacheKey);
    setReloadTick((t) => t + 1);
  };

  const handleOpenInNewTab = () => {
    if (!preview) return;
    const win = window.open(preview.url, '_blank');
    if (!win) {
      toast.error('Pop-up blocked. Allow pop-ups to open the file in a new tab.');
      return;
    }
    win.opener = null;
  };

  const handleDownload = () => {
    if (!file) return;
    const baseName = (fileName || title || 'file').replace(/[^\w-]+/g, '_').slice(0, 60);
    _downloadBlob(file, `${baseName}.${ext}`);
  };

  const fileInfo = file
    ? [ext.toUpperCase(), dimensions && `${dimensions.width} × ${dimensions.height}px`, _bytesToSize(file.size, 1)]
        .filter(Boolean)
        .join(' • ')
    : '';

  const renderBody = () => {
    if (loading) {
      return (
        <div className="m-auto">
          <InlineSpinner label="Loading file..." />
        </div>
      );
    }
    if (error) {
      return (
        <div className="m-auto p-6">
          <EmptyState size="sm" icon={FileX} title="File unavailable" description="The file could not be loaded." />
          {(load || cacheKey) && (
            <div className="mt-3 flex justify-center">
              <Button type="button" variant="outline" size="sm" icon={<RotateCcw size={14} />} onClick={handleRetry}>
                Retry
              </Button>
            </div>
          )}
        </div>
      );
    }
    if (!preview) return null;
    if (isPdf) {
      return <iframe src={preview.url} title={title || 'File preview'} className="h-[70vh] w-full bg-white" />;
    }
    if (isImage) {
      return (
        <div className="m-auto p-4">
          <img
            src={preview.url}
            alt={title || 'Preview'}
            draggable={false}
            onLoad={(e) => setFitWidth(e.currentTarget.clientWidth || e.currentTarget.naturalWidth)}
            onError={() => setError(true)}
            onDoubleClick={() => setZoom((z) => (z === 1 ? 2 : 1))}
            className={cn(
              'block select-none rounded-sm shadow-md transition-[width,max-width] duration-150',
              zoom === 1
                ? 'max-h-[calc(92vh-190px)] max-w-full cursor-zoom-in object-contain'
                : 'max-w-none cursor-zoom-out'
            )}
            style={fitWidth && zoom !== 1 ? { width: fitWidth * zoom } : undefined}
          />
        </div>
      );
    }
    return (
      <div className="m-auto p-6">
        <EmptyState
          size="sm"
          icon={FileX}
          title="No preview available"
          description="This file type can't be previewed. Download it to view."
        />
      </div>
    );
  };

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent
        className="flex max-h-[92vh] w-[calc(100vw-2rem)] max-w-4xl flex-col gap-0 overflow-hidden p-0"
        onKeyDown={handleKeyDown}
      >
        <DialogHeader className="border-b px-5 py-4 pr-12 text-left">
          <DialogTitle className="truncate text-base" title={title}>
            {title || 'File preview'}
          </DialogTitle>
          <DialogDescription className="truncate text-xs">{description || 'Preview'}</DialogDescription>
        </DialogHeader>

        <div
          className={cn(
            'relative flex min-h-[280px] flex-1 overflow-auto thin-scrollbar',
            'bg-muted/40 [background-image:linear-gradient(45deg,var(--surface-sunken)_25%,transparent_25%),linear-gradient(-45deg,var(--surface-sunken)_25%,transparent_25%),linear-gradient(45deg,transparent_75%,var(--surface-sunken)_75%),linear-gradient(-45deg,transparent_75%,var(--surface-sunken)_75%)]',
            '[background-position:0_0,0_8px,8px_-8px,-8px_0] [background-size:16px_16px]'
          )}
          onWheel={handleWheel}
        >
          {renderBody()}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t px-5 py-3">
          <span className="text-xs text-muted-foreground tabular-nums">{fileInfo || ' '}</span>
          <div className="flex items-center gap-1.5">
            {isImage && (
              <>
                <ZoomButton label="Zoom out (-)" disabled={zoom <= MIN_ZOOM} onClick={() => zoomBy(-ZOOM_STEP)}>
                  <ZoomOut size={14} />
                </ZoomButton>
                <span className="w-12 text-center text-xs font-medium tabular-nums">
                  {zoom === 1 ? 'Fit' : `${Math.round(zoom * 100)}%`}
                </span>
                <ZoomButton label="Zoom in (+)" disabled={zoom >= MAX_ZOOM} onClick={() => zoomBy(ZOOM_STEP)}>
                  <ZoomIn size={14} />
                </ZoomButton>
                <ZoomButton label="Fit to screen (0)" disabled={zoom === 1} onClick={() => setZoom(1)}>
                  <Maximize2 size={14} />
                </ZoomButton>
                <div className="mx-1 h-5 w-px bg-border" aria-hidden />
              </>
            )}
            <Button
              type="button"
              variant="outline"
              size="sm"
              icon={<ExternalLink size={14} />}
              disabled={!preview}
              onClick={handleOpenInNewTab}
            >
              Open
            </Button>
            <Button type="button" size="sm" icon={<Download size={14} />} disabled={!file} onClick={handleDownload}>
              Download
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ZoomButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      className="h-8 w-8"
      title={label}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </Button>
  );
}
