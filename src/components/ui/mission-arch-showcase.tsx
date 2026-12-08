import React, { useEffect, useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { IOSButton } from './Primitives';
import { ORGANISATION, SITE_IMAGES } from '../../data/siteContent';

interface ArchCardSpec {
  src: string;
  alt: string;
  posClass: string;
  /** Approximate normalized anchor within desktop stage (0..1) for snow dispersion */
  nx: number;
  ny: number;
  baseRotate: number;
  /** Offset vector from central focal area to card's arch slot (for radial fan-in) */
  fanFromX: number;
  fanFromY: number;
  /** Drift direction when dissolving into snow */
  vanishDriftX: number;
  vanishDriftY: number;
  staggerIndex: number;
}

const DESKTOP_ARCH_CARDS: ArchCardSpec[] = [
  {
    src: SITE_IMAGES.institutionalPartners.src,
    alt: SITE_IMAGES.institutionalPartners.alt,
    posClass: 'left-[0%] top-[535px] opacity-90',
    nx: 0.06,
    ny: 0.78,
    baseRotate: -86,
    fanFromX: 120,
    fanFromY: -120,
    vanishDriftX: -55,
    vanishDriftY: 45,
    staggerIndex: 0,
  },
  {
    src: SITE_IMAGES.ruralClassroom.src,
    alt: SITE_IMAGES.ruralClassroom.alt,
    posClass: 'left-[3%] top-[385px]',
    nx: 0.09,
    ny: 0.58,
    baseRotate: -72,
    fanFromX: 110,
    fanFromY: -70,
    vanishDriftX: -65,
    vanishDriftY: 32,
    staggerIndex: 1,
  },
  {
    src: SITE_IMAGES.hardwareLab.src,
    alt: SITE_IMAGES.hardwareLab.alt,
    posClass: 'left-[10%] top-[220px]',
    nx: 0.16,
    ny: 0.36,
    baseRotate: -52,
    fanFromX: 95,
    fanFromY: 20,
    vanishDriftX: -48,
    vanishDriftY: 20,
    staggerIndex: 2,
  },
  {
    src: SITE_IMAGES.teacherGuidance.src,
    alt: SITE_IMAGES.teacherGuidance.alt,
    posClass: 'left-[21%] top-[85px]',
    nx: 0.27,
    ny: 0.19,
    baseRotate: -30,
    fanFromX: 60,
    fanFromY: 75,
    vanishDriftX: -28,
    vanishDriftY: 14,
    staggerIndex: 3,
  },
  {
    src: SITE_IMAGES.heroClassroom.src,
    alt: SITE_IMAGES.heroClassroom.alt,
    posClass: 'left-[35%] top-[16px]',
    nx: 0.41,
    ny: 0.11,
    baseRotate: -10,
    fanFromX: 25,
    fanFromY: 95,
    vanishDriftX: -12,
    vanishDriftY: 8,
    staggerIndex: 4,
  },
  {
    src: SITE_IMAGES.collaborativeStem.src,
    alt: SITE_IMAGES.collaborativeStem.alt,
    posClass: 'right-[35%] top-[16px]',
    nx: 0.59,
    ny: 0.11,
    baseRotate: 10,
    fanFromX: -25,
    fanFromY: 95,
    vanishDriftX: 14,
    vanishDriftY: 8,
    staggerIndex: 4,
  },
  {
    src: 'https://i.pinimg.com/736x/01/66/e0/0166e0984ae05ca86279f2c996e626e9.jpg',
    alt: 'Students engaging with digital learning tools in a classroom',
    posClass: 'right-[21%] top-[85px]',
    nx: 0.73,
    ny: 0.19,
    baseRotate: 30,
    fanFromX: -60,
    fanFromY: 75,
    vanishDriftX: 30,
    vanishDriftY: 14,
    staggerIndex: 3,
  },
  {
    src: SITE_IMAGES.ruralClassroom.src,
    alt: SITE_IMAGES.ruralClassroom.alt,
    posClass: 'right-[10%] top-[220px]',
    nx: 0.84,
    ny: 0.36,
    baseRotate: 52,
    fanFromX: -95,
    fanFromY: 20,
    vanishDriftX: 48,
    vanishDriftY: 20,
    staggerIndex: 2,
  },
  {
    src: SITE_IMAGES.teacherGuidance.src,
    alt: SITE_IMAGES.teacherGuidance.alt,
    posClass: 'right-[3%] top-[385px]',
    nx: 0.91,
    ny: 0.58,
    baseRotate: 72,
    fanFromX: -110,
    fanFromY: -70,
    vanishDriftX: 65,
    vanishDriftY: 32,
    staggerIndex: 1,
  },
  {
    src: SITE_IMAGES.hardwareLab.src,
    alt: SITE_IMAGES.hardwareLab.alt,
    posClass: 'right-[0%] top-[535px] opacity-90',
    nx: 0.94,
    ny: 0.78,
    baseRotate: 86,
    fanFromX: -120,
    fanFromY: -120,
    vanishDriftX: 55,
    vanishDriftY: 45,
    staggerIndex: 0,
  },
];

interface Snowflake {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  life: number;
  maxLife: number;
  wobbleAmp: number;
  wobbleFreq: number;
  wobblePhase: number;
  color: string;
  isStar: boolean;
  rot: number;
  vRot: number;
}

function DesktopArchCard({
  card,
  progress,
  reducedMotion,
}: {
  card: ArchCardSpec;
  progress: MotionValue<number>;
  reducedMotion: boolean | null;
}) {
  // Staggered radial bloom-in as user scrolls into the section
  const enterStart = 0.03 + card.staggerIndex * 0.025;
  const enterEnd = 0.28 + card.staggerIndex * 0.028;

  // Staggered snow-vanish dissolve from bottom outer edges upward toward crown
  const vanishStart = 0.62 + (4 - card.staggerIndex) * 0.028;
  const vanishEnd = Math.min(0.96, vanishStart + 0.2);

  const opacity = useTransform(
    progress,
    [enterStart, enterEnd, vanishStart, vanishEnd],
    [0, 1, 1, 0]
  );

  const scale = useTransform(
    progress,
    [enterStart, enterEnd, vanishStart, vanishEnd],
    [0.64, 1, 1, 0.76]
  );

  const x = useTransform(
    progress,
    [enterStart, enterEnd, vanishStart, vanishEnd],
    [card.fanFromX, 0, 0, card.vanishDriftX]
  );

  const y = useTransform(
    progress,
    [enterStart, enterEnd, vanishStart, vanishEnd],
    [card.fanFromY, 0, 0, card.vanishDriftY]
  );

  const rotate = useTransform(
    progress,
    [enterStart, enterEnd, vanishStart, vanishEnd],
    [card.baseRotate * 0.45, card.baseRotate, card.baseRotate, card.baseRotate * 1.14]
  );

  const frostOpacity = useTransform(
    progress,
    [vanishStart - 0.04, vanishStart + 0.08, vanishEnd],
    [0, 0.85, 0.95]
  );

  const blurFilter = useTransform(
    progress,
    [vanishStart, vanishEnd],
    ['blur(0px)', 'blur(12px)']
  );

  if (reducedMotion) {
    return (
      <div
        className={`absolute h-[176px] w-[152px] overflow-hidden rounded-[1.35rem] bg-[#EAF4FC] border border-white/90 shadow-[0_20px_42px_-12px_rgba(16,43,73,0.18)] ${card.posClass}`}
      >
        <img
          src={card.src}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <motion.div
      style={{
        opacity,
        scale,
        x,
        y,
        rotate,
        filter: blurFilter,
      }}
      whileHover={{ scale: 1.07, y: -8 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={`pointer-events-auto absolute h-[176px] w-[152px] overflow-hidden rounded-[1.35rem] bg-[#EAF4FC] border border-white/95 shadow-[0_20px_42px_-12px_rgba(16,43,73,0.18)] will-change-transform ${card.posClass}`}
    >
      <img
        src={card.src}
        alt=""
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover"
      />
      {/* Crystalline frost sheen that crystallizes across the card before vanishing */}
      <motion.div
        style={{ opacity: frostOpacity }}
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/90 via-[#EAF4FC]/75 to-[#A9D4F5]/60"
      />
    </motion.div>
  );
}

export function MissionArchShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.45,
  });

  // Scroll-linked transitions for mobile cards and focal center copy
  const mobileArchOpacity = useTransform(smoothProgress, [0.06, 0.25, 0.68, 0.92], [0, 1, 1, 0]);
  const mobileArchY = useTransform(smoothProgress, [0.06, 0.25, 0.68, 0.92], [36, 0, 0, -24]);
  const mobileArchBlur = useTransform(smoothProgress, [0.7, 0.92], ['blur(0px)', 'blur(10px)']);

  const centerOpacity = useTransform(smoothProgress, [0.1, 0.28, 0.72, 0.94], [0, 1, 1, 0.15]);
  const centerY = useTransform(smoothProgress, [0.1, 0.28, 0.72, 0.94], [32, 0, 0, -28]);
  const centerScale = useTransform(smoothProgress, [0.1, 0.28, 0.72, 0.94], [0.95, 1, 1, 0.96]);

  const pillarsOpacity = useTransform(smoothProgress, [0.16, 0.34, 0.75, 0.96], [0, 1, 1, 0.2]);
  const pillarsY = useTransform(smoothProgress, [0.16, 0.34, 0.75, 0.96], [26, 0, 0, -18]);

  // Snow-vanish particle dispersion canvas synchronized with scroll progress
  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const flakes: Snowflake[] = [];
    let rafId = 0;
    let isVisible = false;
    let lastProgress = smoothProgress.get();
    let time = 0;

    const palette = ['#A9D4F5', '#CFE7FA', '#7BB8E8', '#FFFFFF', '#E2F0FC'];

    const resize = () => {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnFlake = (x: number, y: number, burstSpeed = 1) => {
      if (flakes.length > 260) return;
      const color = palette[Math.floor(Math.random() * palette.length)];
      flakes.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 1.15 * burstSpeed,
        vy: (0.45 + Math.random() * 1.35) * burstSpeed,
        r: 1.5 + Math.random() * 3.1,
        alpha: 0.45 + Math.random() * 0.5,
        life: 0,
        maxLife: 70 + Math.random() * 75,
        wobbleAmp: 0.4 + Math.random() * 1.1,
        wobbleFreq: 0.03 + Math.random() * 0.04,
        wobblePhase: Math.random() * Math.PI * 2,
        color,
        isStar: Math.random() > 0.6,
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.05,
      });
    };

    const drawCrystal = (f: Snowflake, fade: number) => {
      const a = f.alpha * fade;
      if (a <= 0.01) return;
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.rot);
      ctx.globalAlpha = a;

      if (f.isStar && f.r > 2.2) {
        // Delicate 6-point ice crystal visible against white & light blue backgrounds
        ctx.strokeStyle = f.color === '#FFFFFF' ? '#8EC5F0' : f.color;
        ctx.lineWidth = 1.1;
        for (let k = 0; k < 3; k++) {
          ctx.beginPath();
          ctx.moveTo(-f.r * 1.3, 0);
          ctx.lineTo(f.r * 1.3, 0);
          ctx.stroke();
          ctx.rotate(Math.PI / 3);
        }
      } else {
        // Luminous snow speck with subtle frost halo so pure white flakes remain visible
        ctx.fillStyle = f.color;
        ctx.shadowColor = 'rgba(124, 185, 232, 0.55)';
        ctx.shadowBlur = 4;
        ctx.beginPath();
        ctx.arc(0, 0, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const tick = () => {
      if (!isVisible) {
        rafId = 0;
        return;
      }

      time += 1;
      const p = smoothProgress.get();
      const scrollVelocity = Math.abs(p - lastProgress);
      lastProgress = p;

      ctx.clearRect(0, 0, width, height);

      // Gentle ambient frost particles when the section is actively in view
      if (p > 0.2 && p < 0.9 && time % 5 === 0) {
        spawnFlake(Math.random() * width, Math.random() * height * 0.45, 0.55);
      }

      // Emit snow-vanish dispersion bursts right from cards crossing their dissolve threshold
      if (p >= 0.54 && p <= 0.96) {
        const isDesktop = width >= 1024;
        const stageW = Math.min(width, 1260);
        const stageLeft = (width - stageW) / 2;

        if (isDesktop) {
          DESKTOP_ARCH_CARDS.forEach((card) => {
            const vanishStart = 0.6 + (4 - card.staggerIndex) * 0.028;
            const vanishEnd = vanishStart + 0.22;
            if (p >= vanishStart - 0.04 && p <= vanishEnd) {
              const burstRate = scrollVelocity > 0.0015 ? 2 : 1;
              if (Math.random() < 0.48) {
                for (let b = 0; b < burstRate; b++) {
                  const cx = stageLeft + card.nx * stageW + (Math.random() - 0.5) * 120;
                  const cy = card.ny * height + (Math.random() - 0.5) * 120;
                  spawnFlake(cx, cy, 1.15);
                }
              }
            }
          });
        } else if (Math.random() < 0.55) {
          // Mobile fanned card snow dissolve
          const cx = width * (0.15 + Math.random() * 0.7);
          const cy = height * (0.12 + Math.random() * 0.25);
          spawnFlake(cx, cy, 1.05);
        }
      }

      for (let i = flakes.length - 1; i >= 0; i--) {
        const f = flakes[i];
        f.life += 1;
        f.x += f.vx + Math.sin(f.life * f.wobbleFreq + f.wobblePhase) * f.wobbleAmp;
        f.y += f.vy;
        f.rot += f.vRot;

        const lifeRatio = f.life / f.maxLife;
        const fade = lifeRatio < 0.15 ? lifeRatio / 0.15 : Math.max(0, 1 - (lifeRatio - 0.15) / 0.85);
        drawCrystal(f, fade);

        if (f.life >= f.maxLife || f.y > height + 24) {
          flakes.splice(i, 1);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible && !rafId) {
          resize();
          rafId = window.requestAnimationFrame(tick);
        }
      },
      { threshold: 0.01 }
    );

    observer.observe(section);
    window.addEventListener('resize', resize);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, smoothProgress]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FFFFFF] py-16 sm:py-20 lg:py-24 border-t border-[#183B63]/8"
    >
      {/* Snow-Vanish Particle Dispersion Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      />

      <div className="relative z-10 mx-auto max-w-[1340px] px-5 sm:px-8">
        {/* Mobile / Tablet Compact Fanned Arch (visible below lg) */}
        <motion.div
          style={
            reducedMotion
              ? undefined
              : { opacity: mobileArchOpacity, y: mobileArchY, filter: mobileArchBlur }
          }
          className="mb-10 flex items-center justify-center gap-2 sm:gap-3 lg:hidden"
        >
          {[
            { src: SITE_IMAGES.ruralClassroom.src, alt: SITE_IMAGES.ruralClassroom.alt, cls: '-rotate-12 translate-y-4 w-16 sm:w-24' },
            { src: SITE_IMAGES.teacherGuidance.src, alt: SITE_IMAGES.teacherGuidance.alt, cls: '-rotate-6 translate-y-1 w-20 sm:w-28' },
            { src: SITE_IMAGES.heroClassroom.src, alt: SITE_IMAGES.heroClassroom.alt, cls: 'rotate-0 -translate-y-1 w-24 sm:w-32 z-10' },
            { src: SITE_IMAGES.collaborativeStem.src, alt: SITE_IMAGES.collaborativeStem.alt, cls: 'rotate-6 translate-y-1 w-20 sm:w-28' },
            { src: SITE_IMAGES.hardwareLab.src, alt: SITE_IMAGES.hardwareLab.alt, cls: 'rotate-12 translate-y-4 w-16 sm:w-24' },
          ].map((card, i) => (
            <div
              key={i}
              className={`aspect-[4/4.6] shrink-0 overflow-hidden rounded-2xl bg-[#EAF4FC] border border-white shadow-[0_14px_30px_-10px_rgba(16,43,73,0.2)] ${card.cls}`}
            >
              <img
                src={card.src}
                alt={card.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </motion.div>

        {/* Desktop Wide Enveloping Radial Photo Arch Stage */}
        <div className="relative mx-auto w-full max-w-[1260px] lg:min-h-[710px] lg:pt-[270px] flex flex-col items-center justify-between">
          {/* Animated Scroll-Driven Radial Arch Cards (Desktop lg+) */}
          <div className="pointer-events-none hidden lg:block" aria-hidden="true">
            {DESKTOP_ARCH_CARDS.map((card, i) => (
              <DesktopArchCard
                key={i}
                card={card}
                progress={smoothProgress}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>

          {/* Center Focal Copy & Action Stack */}
          <motion.div
            style={
              reducedMotion
                ? undefined
                : { opacity: centerOpacity, y: centerY, scale: centerScale }
            }
            className="relative z-10 mx-auto max-w-xl text-center px-2"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A34A]">
              Our Mission
            </span>
            <h2 className="mt-3 font-[family-name:'Instrument_Serif',Georgia,serif] font-normal text-[2.65rem] sm:text-[3.5rem] lg:text-[4.25rem] leading-[1.03] tracking-[-0.015em] text-[#102B49]">
              Technology Should Open
              <br />
              Doors, Not Barriers
            </h2>
            <p className="mx-auto mt-5 max-w-md text-[14px] sm:text-[15px] leading-[1.65] text-[#64748B]">
              {ORGANISATION.mission}
            </p>

            <div className="mt-7 flex justify-center">
              <IOSButton
                to="/about"
                variant="navy"
                className="!bg-[#102B49] hover:!bg-[#183B63] !px-7 !py-3 min-h-[46px] text-[13.5px] shadow-[0_12px_26px_-6px_rgba(16,43,73,0.34)]"
              >
                <span>Read Our Story</span>
                <ArrowRight className="h-4 w-4 text-[#A9D4F5]" />
              </IOSButton>
            </div>
          </motion.div>

          {/* Bottom 3-Column Mission Pillars With Vertical Hairline Dividers */}
          <motion.div
            style={reducedMotion ? undefined : { opacity: pillarsOpacity, y: pillarsY }}
            className="relative z-10 mx-auto mt-14 lg:mt-16 w-full max-w-3xl grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#183B63]/12 border-t border-[#183B63]/8 pt-8 sm:pt-0 sm:border-t-0"
          >
            {[
              {
                title: 'Affordable Access',
                body: 'Overcoming upfront hardware cost barriers with school-aligned financing.',
              },
              {
                title: 'Educator Enablement',
                body: 'Equipping teachers with hands-on digital fluency and ongoing support.',
              },
              {
                title: 'Continental Scale',
                body: 'Anchored in Zimbabwe with a 2035 horizon toward one million learners.',
              },
            ].map((item) => (
              <div key={item.title} className="py-5 sm:py-2 sm:px-7 text-center">
                <h3 className="font-[family-name:'Instrument_Serif',Georgia,serif] text-xl sm:text-[1.45rem] font-normal tracking-tight text-[#102B49]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#64748B]">
                  {item.body}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
