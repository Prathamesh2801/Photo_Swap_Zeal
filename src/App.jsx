import { Toaster } from "react-hot-toast";
import Routes from "./routes/routes";
export default function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'var(--color-surface)',
            color: 'var(--color-ink)',
            border: '1px solid var(--color-border-soft)',
            borderRadius: '12px',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '13px',
            boxShadow: 'var(--shadow-md)',
          },
          success: {
            iconTheme: { primary: 'var(--color-sage)', secondary: 'var(--color-surface)' },
          },
          error: {
            iconTheme: { primary: 'var(--color-error)', secondary: 'var(--color-surface)' },
          },
          loading: {
            iconTheme: { primary: 'var(--color-accent)', secondary: 'var(--color-accent-dim)' },
          },
          duration: 4000,
        }}
      />
    <Routes/>
    </>
  )
}
