/**
 * The react-js-plugins helpers this app uses, under the same names.
 * The package itself can't be imported here: it reads `window` while loading, which fails on the server.
 */
import type { ClipboardEvent, KeyboardEvent } from 'react';

const MIME_TYPES: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  gif: 'image/gif',
  webp: 'image/webp',
  svg: 'image/svg+xml',
  bmp: 'image/bmp',
  ico: 'image/x-icon',
  avif: 'image/avif',
  pdf: 'application/pdf',
  txt: 'text/plain',
  csv: 'text/csv',
  html: 'text/html',
  json: 'application/json',
  xml: 'application/xml',
  zip: 'application/zip',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xls: 'application/vnd.ms-excel',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ppt: 'application/vnd.ms-powerpoint',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  mp3: 'audio/mpeg',
  wav: 'audio/wav',
  mp4: 'video/mp4',
  webm: 'video/webm',
};

const getMimeType = (fileName: string) =>
  MIME_TYPES[fileName.split('.').pop()?.toLowerCase() ?? ''] ?? 'application/octet-stream';

export function _isNotEmpty(value: unknown): boolean {
  if (value == null || value === false) return false;
  if (typeof value === 'string') return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  if (value instanceof Date) return true;
  if (value instanceof Set || value instanceof Map) return value.size > 0;
  if (typeof value === 'object') return Object.keys(value).length > 0;
  return true;
}

export const _isValidString = (value: unknown): value is string => typeof value === 'string' && value.trim() !== '';

export const _toTitleCase = (text: string | null | undefined): string =>
  (text ?? '')
    .toLowerCase()
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

/** Replaces every item that has children under `key` with those children, at any depth. */
export function _flattenArrayByKey<T extends object>(items: T[], key: keyof T): T[] {
  return items.flatMap((item) => {
    const children = item[key];
    return Array.isArray(children) && children.length > 0 ? _flattenArrayByKey(children as T[], key) : [item];
  });
}

/** Resolves to whether the text reached the clipboard. */
export async function _copyText(text: string): Promise<boolean> {
  if (!text) return false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    // navigator.clipboard is missing on plain http.
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      return document.execCommand('copy');
    } finally {
      textarea.remove();
    }
  } catch {
    return false;
  }
}

const NAVIGATION_KEYS = ['Backspace', 'Tab', 'ArrowLeft', 'ArrowRight', 'Delete', 'Home', 'End'];

export function _allowDecimalKeys(event: KeyboardEvent<HTMLInputElement>): void {
  if (event.ctrlKey || event.metaKey || NAVIGATION_KEYS.includes(event.key) || /^\d$/.test(event.key)) return;
  if (event.key === '.' && !event.currentTarget.value.includes('.')) return;
  event.preventDefault();
}

export function _handlePasteDecimalKeys(event: ClipboardEvent<HTMLInputElement>): void {
  if (!/^-?\d+(\.\d+)?$/.test(event.clipboardData.getData('text'))) event.preventDefault();
}

export async function _handleApi<T>(
  call: Promise<T>,
  onSuccess: (result: T) => void,
  onError: (error: unknown) => void,
  onFinally?: () => void
): Promise<void> {
  try {
    onSuccess(await call);
  } catch (error) {
    onError(error);
  } finally {
    onFinally?.();
  }
}

export const _isImageFile = (file: Blob): boolean =>
  file.type ? file.type.startsWith('image/') : file instanceof File && getMimeType(file.name).startsWith('image/');

export function _getExtensionFromMime(mimeType: string): string {
  const type = mimeType.split(';')[0].trim().toLowerCase();
  return Object.keys(MIME_TYPES).find((ext) => MIME_TYPES[ext] === type) ?? '';
}

export function _bytesToSize(bytes: number, decimals = 2): string {
  if (bytes === 0) return '0 Bytes';
  const units = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${parseFloat((bytes / 1024 ** i).toFixed(Math.max(decimals, 0)))} ${units[i]}`;
}

export const _createFilePreview = (file: Blob): string => URL.createObjectURL(file);

export function _revokeFilePreview(url: string): void {
  if (url.startsWith('blob:')) URL.revokeObjectURL(url);
}

export function _downloadBlob(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.click();
  // Later, so the browser has started reading the file.
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

/** The file's content as base64, without the `data:` prefix. */
export const _fileToBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = typeof reader.result === 'string' ? reader.result.split(',')[1] : undefined;
      if (base64) resolve(base64);
      else reject(new Error('Failed to extract base64 data'));
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });

/** Accepts plain base64 or a data URL. Throws when the data can't be decoded. */
export function _base64ToFile(base64: string, fileName: string, mimeType?: string): File {
  const trimmed = base64.trim();
  const prefix = /^data:([^;,]*)(?:;[^,]*)?;base64,/i.exec(trimmed);
  const data = prefix ? trimmed.slice(prefix[0].length) : trimmed;
  const bytes = Uint8Array.from(atob(data.replace(/\s/g, '')), (char) => char.charCodeAt(0));
  return new File([bytes], fileName, { type: mimeType || prefix?.[1] || getMimeType(fileName) });
}

export async function _getImageDimensions(file: Blob): Promise<{ width: number; height: number }> {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    return { width: image.naturalWidth, height: image.naturalHeight };
  } finally {
    URL.revokeObjectURL(url);
  }
}
