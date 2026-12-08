import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Monitor } from 'lucide-react';
import { Link, RoutePath } from '../../lib/router';

export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function GlassSurface({
  children,
  variant = 'light',
  className = '',
}: {
  children: React.ReactNode;
  variant?: 'light' | 'blue' | 'navy';
  className?: string;
}) {
  const variantClass =
    variant === 'navy'
      ? 'glass-panel-navy text-white'
      : variant === 'blue'
      ? 'glass-panel-blue text-[#172B43]'
      : 'glass-panel text-[#172B43]';

  return <div className={`rounded-3xl ${variantClass} ${className}`}>{children}</div>;
}

export function SectionHeader({
  kicker,
  title,
  description,
  align = 'left',
  dark = false,
  className = '',
}: {
  kicker: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  dark?: boolean;
  className?: string;
}) {
  const alignClasses = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';
  return (
    <div className={`flex flex-col ${alignClasses} ${className}`}>
      <span
        className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${
          dark ? 'text-[#C9A34A]' : 'text-[#C9A34A]'
        }`}
      >
        {kicker}
      </span>
      <h2
        className={`mt-3 text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.12] tracking-[-0.025em] max-w-2xl ${
          dark ? 'text-white' : 'text-[#183B63]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-[17px] leading-[1.7] max-w-2xl ${
            dark ? 'text-[#A9D4F5]/90' : 'text-[#64748B]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

type ButtonVariant = 'navy' | 'glass' | 'gold' | 'pale-blue' | 'outline-navy';

const BUTTON_STYLES: Record<ButtonVariant, string> = {
  navy: 'bg-[#183B63] text-white hover:bg-[#102B49] shadow-[0_10px_24px_-6px_rgba(24,59,99,0.35),inset_0_1px_0_rgba(255,255,255,0.16)]',
  glass:
    'bg-white/80 backdrop-blur-xl text-[#183B63] border border-white/90 hover:bg-white shadow-[0_8px_24px_-6px_rgba(24,59,99,0.12),inset_0_1px_0_rgba(255,255,255,0.95)]',
  gold: 'bg-[#C9A34A] text-[#102B49] hover:bg-[#b8923c] shadow-[0_10px_24px_-6px_rgba(201,163,74,0.38),inset_0_1px_0_rgba(255,255,255,0.35)]',
  'pale-blue':
    'bg-[#EAF4FC] text-[#183B63] hover:bg-[#d9ecfb] border border-[#A9D4F5]/50 shadow-[0_4px_14px_-4px_rgba(24,59,99,0.08)]',
  'outline-navy':
    'bg-transparent text-[#183B63] border border-[#183B63]/20 hover:border-[#183B63]/45 hover:bg-[#F5F8FC]',
};

export function IOSButton({
  children,
  to,
  hash,
  state,
  onClick,
  variant = 'navy',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
}: {
  children: React.ReactNode;
  to?: RoutePath;
  hash?: string;
  state?: Record<string, string>;
  onClick?: () => void;
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}) {
  const sizeClass =
    size === 'sm'
      ? 'px-4 py-2 text-[13px]'
      : size === 'lg'
      ? 'px-7 py-4 text-[15px]'
      : 'px-6 py-3 text-[14px]';

  const baseClass = `inline-flex items-center justify-center gap-2.5 rounded-full font-medium whitespace-nowrap shrink-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.97] disabled:opacity-55 disabled:pointer-events-none cursor-pointer ${sizeClass} ${BUTTON_STYLES[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} hash={hash} state={state} className={baseClass}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={baseClass}>
      {children}
    </button>
  );
}

export function EditorialImage({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[16/10]',
  objectPosition = 'object-center',
  className = '',
  imgClassName = '',
  children,
}: {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  objectPosition?: string;
  className?: string;
  imgClassName?: string;
  children?: React.ReactNode;
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`group relative ${className}`}>
      <div
        className={`relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#EAF4FC] via-[#F5F8FC] to-[#A9D4F5]/30 border border-[#183B63]/8 shadow-[0_24px_48px_-16px_rgba(24,59,99,0.12)] ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] ${objectPosition} ${imgClassName}`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 text-[#183B63] shadow-sm">
              <Monitor className="h-5 w-5" />
            </div>
            <p className="mt-3 max-w-xs text-xs font-medium text-[#183B63]/70">{alt}</p>
          </div>
        )}
        {children}
      </div>
      {caption && (
        <figcaption className="mt-3 text-xs tracking-wide text-[#64748B]">{caption}</figcaption>
      )}
    </figure>
  );
}
