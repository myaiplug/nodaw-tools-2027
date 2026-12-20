'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function ConvertPage() {
  return (
    <div className="min-h-screen bg-[var(--void)] text-[var(--text)]">
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-5 md:px-10">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-2 h-2 rounded-full bg-[var(--signal)] group-hover:scale-125 transition-transform" />
          <span className="text-sm font-medium tracking-[0.2em]">NODAW</span>
        </Link>
        <Link
          href="/"
          className="text-xs tracking-widest text-[var(--text-muted)] hover:text-[var(--signal)] transition-colors"
        >
          ← ALL TOOLS
        </Link>
      </nav>

      <main className="pt-28 pb-20 px-6">
        <div className="mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-[var(--signal)]" />
              <span className="text-[10px] tracking-[0.18em] text-[var(--text-dim)]">
                WAV / MP3 / MP4
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-4">
              ConvertIT
            </h1>
            <p className="text-[var(--text-muted)] text-lg mb-12 max-w-xl">
              Lossless format conversion and audio extraction from video.
              Everything runs locally in your browser.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="rounded-2xl border border-dashed border-white/10 bg-[var(--graphite)] p-16 text-center"
          >
            <div className="w-12 h-12 mx-auto mb-6 rounded-full border border-white/10 flex items-center justify-center">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-[var(--signal)]"
              >
                <path d="M12 16V4M12 4L8 8M12 4L16 8" />
                <path d="M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
              </svg>
            </div>
            <p className="text-[var(--text)] font-medium mb-2">
              Drop audio or video here
            </p>
            <p className="text-sm text-[var(--text-muted)] mb-8">
              MP3, WAV, FLAC, OGG, M4A, MP4 supported
            </p>
            <button className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-6 py-3 text-sm tracking-widest hover:border-[var(--signal)]/40 hover:bg-[var(--signal)]/5 transition-all">
              SELECT FILE
            </button>
          </motion.div>

          <p className="mt-8 text-center text-xs text-[var(--text-dim)] tracking-wider">
            100% LOCAL · NO UPLOAD · NO ACCOUNT
          </p>
        </div>
      </main>
    </div>
  );
}
