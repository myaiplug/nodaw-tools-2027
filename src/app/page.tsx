'use client';

import { motion } from 'framer-motion';
import HeroSculpture from '@/components/HeroSculpture';
import ToolCard from '@/components/ToolCard';
import Link from 'next/link';

const tools = [
  {
    id: 'convert',
    name: 'ConvertIT',
    tag: 'WAV / MP3 / MP4',
    description:
      'Lossless format conversion and audio extraction from video. Browser-native.',
    accent: 'signal' as const,
    href: '/convert',
    image: '/convert-icon.jpg',
  },
  {
    id: 'trim',
    name: 'TrimIT',
    tag: 'CUT · FADE · REVERSE',
    description:
      'Precision waveform editor with select, cut, fade, reverse, and full undo.',
    accent: 'signal' as const,
    href: '/trim',
    icon: 'trim',
  },
  {
    id: 'fx',
    name: 'FxIT',
    tag: 'EQ · REVERB · FX',
    description:
      'Studio effects with real-time preview and professional chain presets.',
    accent: 'tungsten' as const,
    href: '/fx',
    icon: 'fx',
  },
  {
    id: 'vocals',
    name: 'Vocal Isolator',
    tag: 'EXTRACT VOCALS',
    description:
      'Isolate vocals from any stereo track using center-channel extraction.',
    accent: 'signal' as const,
    href: '/vocals',
    icon: 'vocals',
  },
  {
    id: 'karaoke',
    name: 'Karaoke Maker',
    tag: 'REMOVE VOCALS',
    description:
      'Create karaoke tracks. Remove vocals, adjust key and tempo.',
    accent: 'tungsten' as const,
    href: '/karaoke',
    icon: 'karaoke',
  },
  {
    id: 'master',
    name: 'Mastering Tool',
    tag: 'POLISH & MASTER',
    description:
      'Professional mastering chain: compressor, limiter, EQ, stereo widener.',
    accent: 'signal' as const,
    href: '/master',
    icon: 'master',
  },
  {
    id: 'icon',
    name: 'Image to ICO',
    tag: 'MULTI-RES',
    description:
      'Generate ICO files with embedded resolutions. Perfect for favicons and apps.',
    accent: 'tungsten' as const,
    href: '/icon',
    icon: 'icon',
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--void)] text-[var(--text)]">
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-5 md:px-10 bg-gradient-to-b from-[var(--void)] to-transparent">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-2 h-2 rounded-full bg-[var(--signal)] group-hover:scale-125 transition-transform" />
          <span className="text-sm font-medium tracking-[0.2em] text-[var(--text)]">
            NODAW
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-xs tracking-widest text-[var(--text-muted)]">
          {['CONVERT', 'TRIM', 'FX', 'VOCALS', 'KARAOKE', 'MASTER'].map(
            (item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase()}`}
                className="hover:text-[var(--signal)] transition-colors"
              >
                {item}
              </Link>
            )
          )}
        </div>
      </nav>

      <HeroSculpture>
        <div className="flex h-full flex-col items-center justify-center px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-[11px] tracking-[0.2em] text-[var(--text-muted)] backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--signal)]" />
              FREE CREATOR TOOLS — POWERED BY NODAW
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.4,
              delay: 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[0.95]"
          >
            Create.
            <br />
            <span className="text-[var(--signal)]">Convert.</span>
            <br />
            Launch.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.35 }}
            className="mt-8 max-w-xl text-[var(--text-muted)] text-base md:text-lg leading-relaxed"
          >
            Ten professional creator tools — convert, trim, effects, vocal
            isolate, karaoke, mastering, and more. All free. All browser-based.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="mt-14 flex items-center gap-12 md:gap-16"
          >
            {[
              { value: '10', label: 'FREE TOOLS' },
              { value: '0', label: 'SIGN-UP' },
              { value: '<1s', label: 'PROCESSING' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-medium text-[var(--signal)] tracking-tight">
                  {stat.value}
                </div>
                <div className="mt-1 text-[10px] tracking-[0.2em] text-[var(--text-dim)]">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </HeroSculpture>

      <section className="relative py-28 md:py-36 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 md:mb-20 text-center">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">
              Choose Your Tool.
              <br />
              <span className="text-[var(--signal)]">Start Creating.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {tools.map((tool, i) => (
              <ToolCard key={tool.id} tool={tool} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#0C0C10_0%,_#040405_70%)]" />
        <div className="relative mx-auto max-w-3xl text-center">
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05]">
            Ready for the
            <br />
            <span className="text-[var(--signal)]">Full Studio?</span>
          </h2>
          <p className="mt-6 text-[var(--text-muted)] text-lg max-w-xl mx-auto">
            These free tools are just the beginning. NoDAW is a complete
            DAW-less production ecosystem — CLI-first, one-time purchase, zero
            subscriptions.
          </p>
          <a
            href="https://nodawlabs.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-8 py-4 text-sm tracking-widest hover:border-[var(--signal)]/40 hover:bg-[var(--signal)]/5 transition-all"
          >
            EXPLORE NODAW STUDIO
            <span className="text-[var(--signal)]">↗</span>
          </a>
        </div>
      </section>

      <footer className="border-t border-white/5 py-10 px-6">
        <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-[var(--text-dim)] tracking-wider">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[var(--signal)]" />
            NODAW TOOLS
          </div>
          <div>Built with precision in Louisville, KY</div>
          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="hover:text-[var(--text-muted)] transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="hover:text-[var(--text-muted)] transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
