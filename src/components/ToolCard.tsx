'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface Tool {
  id: string;
  name: string;
  tag: string;
  description: string;
  accent: 'signal' | 'tungsten';
  href: string;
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
        <div className="relative h-full rounded-2xl border border-white/[0.06] bg-[var(--graphite)] p-6 transition-all duration-500 hover:border-white/10 hover:bg-[var(--panel)]">
          <div className="flex items-center gap-2 mb-5">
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

          <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-8">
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

          <div
            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              boxShadow: `0 0 40px -10px ${accentColor}33`,
            }}
          />
        </div>
      </Link>
    </motion.div>
  );
}
