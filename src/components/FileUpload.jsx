import { useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ACCEPTED_EXTENSIONS = [
  'image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml',
  'image/bmp', 'image/tiff', 'application/pdf', 'text/plain',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

const IMAGE_TYPES = [
  'image/jpeg', 'image/png', 'image/gif', 'image/webp',
  'image/svg+xml', 'image/bmp', 'image/tiff',
];

const formatBytes = (bytes) => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
};

const getFileIcon = (type) => {
  if (IMAGE_TYPES.includes(type)) return '🖼';
  if (type === 'application/pdf') return '📄';
  if (type.includes('word')) return '📝';
  if (type === 'text/plain') return '📃';
  return '📁';
};

export default function FileUpload({
  label = 'File',
  sublabel = '',
  file,
  preview,
  onFileChange,
  onClear,
  index = 1,
  disabled = false,
}) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const processFile = useCallback((f) => {
    if (!f) return;
    const objectUrl = IMAGE_TYPES.includes(f.type) ? URL.createObjectURL(f) : null;
    onFileChange(f, objectUrl);
  }, [onFileChange]);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files?.[0];
    if (f) processFile(f);
  }, [processFile]);

  const handleDragOver = (e) => { e.preventDefault(); setDragging(true); };
  const handleDragLeave = () => setDragging(false);

  const handleChange = (e) => {
    const f = e.target.files?.[0];
    if (f) processFile(f);
  };

  const isImage = file && IMAGE_TYPES.includes(file.type);

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Label row */}
      <div className="flex items-center gap-2">
        <span className="w-6 h-6 rounded-full bg-accent text-surface text-xs font-display font-semibold flex items-center justify-center shadow-accent">
          {index}
        </span>
        <div>
          <p className="text-sm font-medium text-ink leading-tight">{label}</p>
          {sublabel && <p className="text-xs text-ink-muted">{sublabel}</p>}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!file ? (
          /* ── Drop Zone ── */
          <motion.div
            key="dropzone"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            onClick={() => !disabled && inputRef.current?.click()}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={[
              'relative flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed',
              'cursor-pointer select-none transition-all duration-200 p-8 min-h-[200px]',
              dragging
                ? 'border-accent bg-accent-dim shadow-accent scale-[1.01]'
                : 'border-border bg-surface hover:border-accent hover:bg-accent-dim/40',
              disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
            ].join(' ')}
          >
            <input
              ref={inputRef}
              type="file"
              accept={ACCEPTED_EXTENSIONS.join(',')}
              className="hidden"
              onChange={handleChange}
              disabled={disabled}
            />

            {/* Animated upload icon */}
            <motion.div
              animate={dragging ? { scale: 1.15, rotate: -4 } : { scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="w-14 h-14 rounded-xl bg-surface-alt border border-border-soft flex items-center justify-center shadow-sm"
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/>
                <line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
            </motion.div>

            <div className="text-center">
              <p className="text-sm font-medium text-ink">
                {dragging ? 'Release to upload' : 'Drop file here'}
              </p>
              <p className="text-xs text-ink-muted mt-1">or <span className="text-accent underline underline-offset-2">browse</span> from your device</p>
            </div>

            <p className="text-[10px] text-ink-faint tracking-wide uppercase">
              JPG · PNG · GIF · WebP · SVG · PDF · DOCX · TXT
            </p>
          </motion.div>
        ) : (
          /* ── Preview Card ── */
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3, type: 'spring', stiffness: 260, damping: 22 }}
            className="relative rounded-xl border border-border-soft bg-surface shadow-md overflow-hidden"
          >
            {/* Image preview */}
            {isImage && preview ? (
              <div className="relative w-full bg-surface-alt" style={{ minHeight: 180 }}>
                <img
                  src={preview}
                  alt={file.name}
                  className="w-full object-contain max-h-64"
                  style={{ display: 'block' }}
                />
                {/* Subtle overlay gradient */}
                <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-surface/80 to-transparent" />
              </div>
            ) : (
              /* Non-image placeholder */
              <div className="flex items-center justify-center bg-surface-alt" style={{ minHeight: 140 }}>
                <div className="flex flex-col items-center gap-2 opacity-60">
                  <span className="text-5xl">{getFileIcon(file.type)}</span>
                  <span className="text-xs text-ink-muted uppercase tracking-widest">
                    {file.type.split('/')[1] || 'file'}
                  </span>
                </div>
              </div>
            )}

            {/* File meta bar */}
            <div className="flex items-center justify-between gap-3 px-4 py-3 bg-surface border-t border-border-soft">
              <div className="min-w-0">
                <p className="text-sm font-medium text-ink truncate">{file.name}</p>
                <p className="text-xs text-ink-muted">{formatBytes(file.size)}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {/* Replace */}
                <button
                  onClick={() => inputRef.current?.click()}
                  title="Replace file"
                  className="w-8 h-8 rounded-lg bg-surface-alt hover:bg-accent-dim border border-border-soft hover:border-accent transition-all flex items-center justify-center text-ink-muted hover:text-accent"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="17 8 12 3 7 8"/>
                    <line x1="12" y1="3" x2="12" y2="15"/>
                  </svg>
                </button>
                {/* Clear */}
                <button
                  onClick={onClear}
                  title="Remove file"
                  className="w-8 h-8 rounded-lg bg-error-dim hover:bg-error border border-error/20 hover:border-error transition-all flex items-center justify-center text-error hover:text-surface"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>
              <input
                ref={inputRef}
                type="file"
                accept={ACCEPTED_EXTENSIONS.join(',')}
                className="hidden"
                onChange={handleChange}
                disabled={disabled}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}