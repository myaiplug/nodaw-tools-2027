'use client';

import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';

export default function HeroSculpture({
  children,
}: {
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.25]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  const smoothY = useSpring(y, { stiffness: 40, damping: 25 });
  const smoothScale = useSpring(scale, { stiffness: 30, damping: 20 });

  return (
    <section
      ref={ref}
      className="relative h-[100svh] w-full overflow-hidden bg-[#040405]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#0C0C10_0%,_#040405_70%)]" />

      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 55%, rgba(92,255,158,0.09) 0%, transparent 55%)',
        }}
        animate={{
          opacity: [0.55, 0.85, 0.55],
          scale: [1, 1.06, 1],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        style={{ y: smoothY, scale: smoothScale, opacity }}
      >
        <motion.div
          className="relative w-[min(92vw,900px)] aspect-[16/10]"
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <div className="absolute inset-0 flex items-end justify-center gap-[2px] px-8 pb-16">
            {Array.from({ length: 48 }).map((_, i) => {
              const h =
                20 +
                Math.sin(i * 0.35) * 35 +
                Math.sin(i * 0.12) * 25 +
                Math.cos(i * 0.08) * 15;
              return (
                <motion.div
                  key={i}
                  className="w-full max-w-[12px] rounded-t-sm origin-bottom"
                  style={{
                    height: `${h}%`,
                    background: `linear-gradient(to top, #5CFF9E33, #5CFF9E)`,
                    boxShadow: '0 0 12px #5CFF9E44',
                  }}
                  animate={{
                    scaleY: [1, 0.85 + Math.sin(i * 0.4) * 0.25, 1],
                    opacity: [0.7, 1, 0.7],
                  }}
                  transition={{
                    duration: 3.5 + (i % 5) * 0.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.04,
                  }}
                />
              );
            })}
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-[radial-gradient(ellipse,_rgba(92,255,158,0.15)_0%,_transparent_70%)] blur-xl" />
        </motion.div>
      </motion.div>

      {[
        { x: '-26%', y: '16%', rotate: -7, delay: 0, duration: 14 },
        { x: '28%', y: '14%', rotate: 5, delay: 1.1, duration: 16 },
        { x: '6%', y: '58%', rotate: -3, delay: 0.5, duration: 13 },
      ].map((panel, i) => (
        <motion.div
          key={i}
          className="absolute w-28 h-16 md:w-40 md:h-24 rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-md"
          style={{
            left: `calc(50% + ${panel.x})`,
            top: `calc(50% + ${panel.y})`,
            rotate: panel.rotate,
            boxShadow: '0 0 40px rgba(92,255,158,0.07)',
          }}
          animate={{
            y: [0, -16, 0],
            x: [0, i % 2 === 0 ? 8 : -8, 0],
            rotate: [panel.rotate, panel.rotate + 2.5, panel.rotate],
          }}
          transition={{
            duration: panel.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: panel.delay,
          }}
        />
      ))}

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 16 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-[2px] h-[2px] rounded-full bg-[#5CFF9E]/35"
            style={{
              left: `${10 + ((i * 5.5) % 80)}%`,
              top: `${20 + ((i * 6.8) % 60)}%`,
            }}
            animate={{
              y: [0, -100],
              opacity: [0, 0.55, 0],
            }}
            transition={{
              duration: 10 + (i % 5),
              repeat: Infinity,
              ease: 'linear',
              delay: i * 0.65,
            }}
          />
        ))}
      </div>

      <div className="relative z-20 h-full">{children}</div>
    </section>
  );
}
