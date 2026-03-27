import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import FileUpload from '../components/FileUpload';

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export default function FileComparePage() {
  const [fileA, setFileA] = useState(null);
  const [previewA, setPreviewA] = useState(null);
  const [fileB, setFileB] = useState(null);
  const [previewB, setPreviewB] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  /* ── helpers ── */
  const handleFileA = (f, url) => { setFileA(f); setPreviewA(url); };
  const handleFileB = (f, url) => { setFileB(f); setPreviewB(url); };

  const clearA = () => {
    if (previewA) URL.revokeObjectURL(previewA);
    setFileA(null); setPreviewA(null);
  };
  const clearB = () => {
    if (previewB) URL.revokeObjectURL(previewB);
    setFileB(null); setPreviewB(null);
  };

  const bothReady = fileA && fileB;

  /* ── final submit (API ready) ── */
  const handleFinalSubmit = async () => {
    if (!bothReady) {
      toast.error('Please upload both files before submitting.');
      return;
    }

    const formData = new FormData();
    formData.append('file_a', fileA);
    formData.append('file_b', fileB);

    const apiCall = new Promise(async (resolve, reject) => {
      setIsSubmitting(true);
      try {
        // ── TODO: replace with your real API endpoint ──
        // const res = await fetch('/api/compare', { method: 'POST', body: formData });
        // if (!res.ok) throw new Error('Server error');
        // const data = await res.json();

        // Simulated delay for now
        await new Promise((r) => setTimeout(r, 2000));
        resolve({ message: 'Files submitted successfully!' });
      } catch (err) {
        reject(err);
      } finally {
        setIsSubmitting(false);
      }
    });

    toast.promise(apiCall, {
      loading: 'Uploading your files…',
      success: (data) => data.message || 'Done!',
      error:   (err)  => err?.message || 'Something went wrong.',
    });
  };

  return (
    <div className="min-h-screen bg-canvas flex flex-col">

      {/* ── Header ── */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full border-b border-border-soft bg-surface/80 backdrop-blur-sm px-6 py-5 flex items-center gap-4"
      >
        <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center shadow-accent shrink-0">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
          </svg>
        </div>
        <div>
          <h1 className="font-display text-lg font-semibold text-ink tracking-tight leading-tight">
            File Compare
          </h1>
          <p className="text-xs text-ink-muted">Upload two files to compare &amp; process</p>
        </div>

        {/* pill badge */}
        <div className="ml-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sage-dim border border-sage-light text-sage text-xs font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-sage animate-pulse" />
            Ready
          </span>
        </div>
      </motion.header>

      {/* ── Main ── */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-8 py-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-8"
        >

          {/* Page intro */}
          <motion.div variants={itemVariants} className="text-center">
            <h2 className="font-display text-3xl text-ink mb-2">Upload your files</h2>
            <p className="text-ink-muted text-sm max-w-md mx-auto">
              Add two files below — images, PDFs, or documents — preview them, then submit for processing.
            </p>
          </motion.div>

          {/* Upload grid */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {/* Card A */}
            <div className="bg-surface rounded-xl border border-border-soft shadow-md p-6 flex flex-col gap-4">
              <FileUpload
                label="Primary File"
                sublabel="This will be used as the base"
                file={fileA}
                preview={previewA}
                onFileChange={handleFileA}
                onClear={clearA}
                index={1}
                disabled={isSubmitting}
              />
            </div>

            {/* Divider – desktop: vertical line / mobile: horizontal */}
            <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center pointer-events-none">
              <div className="w-px h-20 bg-border-soft" />
            </div>

            {/* Card B */}
            <div className="bg-surface rounded-xl border border-border-soft shadow-md p-6 flex flex-col gap-4">
              <FileUpload
                label="Comparison File"
                sublabel="This will be compared against the base"
                file={fileB}
                preview={previewB}
                onFileChange={handleFileB}
                onClear={clearB}
                index={2}
                disabled={isSubmitting}
              />
            </div>
          </motion.div>

          {/* Progress indicator */}
          <motion.div variants={itemVariants} className="flex items-center gap-3 justify-center">
            {[
              { done: !!fileA, label: 'File 1 uploaded' },
              { done: !!fileA && !!fileB, label: 'Both ready' },
            ].map((step, i) => (
              <div key={i} className="flex items-center gap-2">
                {i > 0 && <div className={`h-px w-8 transition-colors duration-500 ${step.done ? 'bg-accent' : 'bg-border'}`} />}
                <div className={`flex items-center gap-1.5 text-xs font-medium transition-colors duration-300 ${step.done ? 'text-accent' : 'text-ink-faint'}`}>
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${step.done ? 'border-accent bg-accent' : 'border-border'}`}>
                    {step.done && (
                      <motion.svg initial={{ scale: 0 }} animate={{ scale: 1 }} width="8" height="8" viewBox="0 0 12 12">
                        <polyline points="2,6 5,9 10,3" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </motion.svg>
                    )}
                  </div>
                  {step.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Submit Button */}
          <motion.div variants={itemVariants} className="flex flex-col items-center gap-3">
            <motion.button
              onClick={handleFinalSubmit}
              disabled={!bothReady || isSubmitting}
              whileHover={bothReady && !isSubmitting ? { scale: 1.02, boxShadow: 'var(--shadow-accent)' } : {}}
              whileTap={bothReady && !isSubmitting ? { scale: 0.98 } : {}}
              className={[
                'relative w-full max-w-sm h-12 rounded-xl font-medium text-sm tracking-wide transition-all duration-300',
                bothReady && !isSubmitting
                  ? 'bg-accent text-surface shadow-md cursor-pointer'
                  : 'bg-surface-alt text-ink-faint border border-border cursor-not-allowed',
              ].join(' ')}
            >
              <AnimatePresence mode="wait">
                {isSubmitting ? (
                  <motion.span
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex items-center justify-center gap-2"
                  >
                    <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                    </svg>
                    Processing…
                  </motion.span>
                ) : (
                  <motion.span
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex items-center justify-center gap-2"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 2L11 13"/><path d="M22 2L15 22l-4-9-9-4 19-7z"/>
                    </svg>
                    Submit &amp; Process
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {!bothReady && (
              <p className="text-xs text-ink-faint">
                {!fileA && !fileB ? 'Upload both files to continue' : !fileA ? 'Upload File 1 to continue' : 'Upload File 2 to continue'}
              </p>
            )}
          </motion.div>

        </motion.div>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-border-soft bg-surface/60 px-6 py-4 text-center">
        <p className="text-xs text-ink-faint">Files are processed securely &mdash; nothing is stored without your consent.</p>
      </footer>
    </div>
  );
}