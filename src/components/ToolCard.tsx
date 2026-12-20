'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

interface Tool {
  id: string;
  name: string;
  tag: string;
  description: string;
  accent: 'signal' | 'tungsten';
  href: string;
  image?: string;
  icon?: string;
}

function AbstractIcon({ type, accent }: { type: string; accent: string }) {
  const color = accent === 'signal' ? '#5CFF9E' : '#FF9F5A';
  const base = 'absolute inset-0 flex items-center justify-center';

  if (type === 'trim') {
    return (
      <div className={base}>
        <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
          <path d="M8 32h48" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.4" />
          <rect x="18" y="20" width="28" height="24" rx="2" stroke={color} strokeWidth="1.5" fill={`${color}11`} />
          <path d="M26 20v24M38 20v24" stroke={color} strokeWidth="1.5" opacity="0.7" />
          <circle cx="18" cy="32" r="3" fill={color} />
          <circle cx="46" cy="32" r="3" fill={color} />
        </svg>
      </div>
    );
  }

  if (type === 'fx') {
    return (
      <div className={base}>
        <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
          <circle cx="20" cy="40" r="8" stroke={color} strokeWidth="1.5" fill={`${color}15`} />
          <circle cx="32" cy="24" r="8" stroke={color} strokeWidth="1.5" fill={`${color}15`} />
          <circle cx="44" cy="40" r="8" stroke={color} strokeWidth="1.5" fill={`${color}15`} />
          <path d="M20 32v-4M32 16v-4M44 32v-4" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <circle cx="20" cy="26" r="2" fill={color} />
          <circle cx="32" cy="12" r="2" fill={color} />
          <circle cx="44" cy="26" r="2" fill={color} />
        </svg>
      </div>
    );
  }

  if (type === 'vocals') {
    return (
      <div className={base}>
        <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
          <ellipse cx="32" cy="28" rx="10" ry="14" stroke={color} strokeWidth="1.5" fill={`${color}12`} />
          <path d="M22 40c0 6 4.5 10 10 10s10-4 10-10" stroke={color} strokeWidth="1.5" />
          <path d="M32 50v6M26 56h12" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M18 24c-4 2-6 6-6 10M46 24c4 2 6 6 6 10" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
        </svg>
      </div>
    );
  }

  if (type === 'karaoke') {
    return (
      <div className={base}>
        <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
          <path d="M20 18c0-6 5-10 12-10s12 4 12 10v14c0 6-5 10-12 10s-12-4-12-10V18z" stroke={color} strokeWidth="1.5" fill={`${color}10`} />
          <path d="M16 32h32" stroke={color} strokeWidth="1.5" strokeDasharray="3 3" opacity="0.5" />
          <circle cx="32" cy="48" r="3" fill={color} />
          <path d="M32 42v3" stroke={color} strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  if (type === 'master') {
    return (
      <div className={base}>
        <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
          <rect x="12" y="36" width="6" height="16" rx="1" fill={color} opacity="0.9" />
          <rect x="22" y="28" width="6" height="24" rx="1" fill={color} opacity="0.7" />
          <rect x="32" y="20" width="6" height="32" rx="1" fill={color} />
          <rect x="42" y="30" width="6" height="22" rx="1" fill={color} opacity="0.8" />
          <path d="M12 20h40" stroke={color} strokeWidth="1" opacity="0.3" />
        </svg>
      </div>
    );
  }

  if (type === 'icon') {
    return (
      <div className={base}>
        <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
          <rect x="14" y="14" width="36" height="36" rx="8" stroke={color} strokeWidth="1.5" fill={`${color}10`} />
          <rect x="22" y="22" width="20" height="20" rx="4" stroke={color} strokeWidth="1.5" opacity="0.7" />
          <circle cx="32" cy="32" r="4" fill={color} />
        </svg>
      </div>
    );
  }

  return (
    <div className={base}>
      <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
        <circle cx="24" cy="32" r="12" stroke={color} strokeWidth="1.5" fill={`${color}12`} />
        <circle cx="40" cy="32" r="12" stroke={color} strokeWidth="1.5" fill={`${color}12`} />
        <path d="M30 26l6 6-6 6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export default function ToolCard({
  tool,
  index,
}: {
  tool: Tool;
  index: number;
}) {
  const accentColor =
    tool.accent === 'signal' ? 'var(--signal)' : 'var(--tungsten)';

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.65,
        delay: index * 0.05,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <Link href={tool.href} className="block group h-full">
        <div className="relative h-full rounded-2xl border border-white/[0.06] bg-[var(--graphite)] overflow-hidden transition-all duration-500 hover:border-white/10 hover:bg-[var(--panel)]">
          <div className="relative h-40 w-full bg-[var(--void)] border-b border-white/[0.04]">
            {tool.image ? (
              <Image
                src={tool.image}
                alt={tool.name}
                fill
                className="object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-700"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            ) : (
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#141418_0%,_#040405_70%)]">
                <AbstractIcon type={tool.icon || tool.id} accent={tool.accent} />
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[var(--graphite)] to-transparent" />
          </div>

          <div className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: accentColor }}
              />
              <span className="text-[10px] tracking-[0.18em] text-[var(--text-dim)]">
                {tool.tag}
              </span>
            </div>

            <h3 className="text-xl font-medium tracking-tight mb-2 group-hover:text-white transition-colors">
              {tool.name}
            </h3>

            <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-6">
              {tool.description}
            </p>

            <div
              className="inline-flex items-center gap-2 text-xs tracking-widest transition-colors"
              style={{ color: accentColor }}
            >
              LAUNCH
              <span className="group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </div>
          </div>

          <div
            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              boxShadow: `0 0 50px -12px ${accentColor}40`,
            }}
          />
        </div>
      </Link>
    </motion.div>
  );
}
