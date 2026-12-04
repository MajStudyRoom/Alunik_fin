import React, { useRef, useState } from 'react';

interface FaceDividerProps {
  direction?: 'ltr' | 'rtl';
  variant?: 'default' | 'pink';
}

function FaceTrack({
  prefix,
  variant,
}: {
  prefix: string;
  variant: 'default' | 'pink';
}) {
  const faces = Array.from({ length: 24 });
  return (
    <div className="flex items-center shrink-0 gap-5 sm:gap-10 md:gap-12 pr-5 sm:pr-10 md:pr-12">
      {faces.map((_, idx) => {
        const isOdd = idx % 2 === 1;
        const transform = isOdd
          ? 'scaleX(-1) translateY(-7px)'
          : 'translateY(6px)';

        if (variant === 'pink') {
          return (
            <div
              key={`${prefix}-${idx}`}
              className="face-pink-mask w-[clamp(30px,8.5vw,42px)] h-[clamp(40px,11vw,56px)] sm:w-[44px] sm:h-[58px] md:w-[48px] md:h-[64px] shrink-0"
              style={{ transform }}
            />
          );
        }

        return (
          <img
            key={`${prefix}-${idx}`}
            src="assets/aistudio/Face_illustration_1_287e4c2d.png"
            alt=""
            draggable={false}
            className="w-[clamp(30px,8.5vw,42px)] h-[clamp(40px,11vw,56px)] sm:w-[44px] sm:h-[58px] md:w-[48px] md:h-[64px] object-contain shrink-0"
            style={{ transform }}
          />
        );
      })}
    </div>
  );
}

export function FaceDivider({
  direction = 'ltr',
  variant = 'default',
}: FaceDividerProps) {
  const [isPressed, setIsPressed] = useState(false);

  return (
    <div
      className="w-full overflow-hidden py-6 sm:py-8 md:py-10 select-none cursor-pointer touch-pan-y"
      aria-hidden="true"
      onPointerDown={() => setIsPressed(true)}
      onPointerUp={() => setIsPressed(false)}
      onPointerLeave={() => setIsPressed(false)}
      onPointerCancel={() => setIsPressed(false)}
    >
      <div
        className={
          direction === 'ltr' ? 'animate-faces-ltr' : 'animate-faces-rtl'
        }
        style={{
          animationDuration: isPressed ? '120s' : '42s',
          transition: 'animation-duration 500ms ease',
        }}
      >
        <FaceTrack prefix="a" variant={variant} />
        <FaceTrack prefix="b" variant={variant} />
      </div>
    </div>
  );
}

interface FloatingDinoProps {
  variant: 'blue' | 'purple';
  flip?: boolean;
  className?: string;
}

export function FloatingDino({
  variant,
  flip = false,
  className = '',
}: FloatingDinoProps) {
  const animRef = useRef<HTMLDivElement>(null);
  const runningAnimRef = useRef<Animation | null>(null);

  const handleTap = () => {
    const el = animRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    if (runningAnimRef.current) {
      runningAnimRef.current.cancel();
    }

    runningAnimRef.current = el.animate(
      [
        {
          transform: 'translate3d(0, 0px, 0) rotate(0deg)',
          offset: 0,
          easing: 'ease-in',
        },
        {
          transform: 'translate3d(0, 2px, 0) rotate(1.5deg)',
          offset: 0.14,
          easing: 'ease-out',
        },
        {
          transform: 'translate3d(0, -22px, 0) rotate(-17deg)',
          offset: 0.48,
          easing: 'ease-in-out',
        },
        {
          transform: 'translate3d(0, -3px, 0) rotate(-2deg)',
          offset: 0.82,
          easing: 'ease-out',
        },
        {
          transform: 'translate3d(0, 0px, 0) rotate(0deg)',
          offset: 1,
        },
      ],
      {
        duration: 720,
      }
    );
  };

  return (
    <button
      type="button"
      onClick={handleTap}
      aria-label="Стрибаючий динозаврик"
      className={`bg-transparent border-0 p-0 cursor-pointer select-none pointer-events-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#345B8D] ${className}`}
    >
      {/* Static flip wrapper keeps horizontal facing separate from jump animation */}
      <div
        className="w-full h-full"
        style={flip ? { transform: 'scaleX(-1)' } : undefined}
      >
        <div ref={animRef} className="w-full h-full will-change-transform">
          {variant === 'blue' ? (
            <div className="dino-blue-mask w-full h-full" />
          ) : (
            <img
              src="assets/aistudio/Long_dino_1_78cc5483.png"
              alt=""
              draggable={false}
              className="w-full h-full object-contain block"
            />
          )}
        </div>
      </div>
    </button>
  );
}

interface InteractiveGlassDinoProps {
  className?: string;
}

export function InteractiveGlassDino({
  className = '',
}: InteractiveGlassDinoProps) {
  const [isPressed, setIsPressed] = useState(false);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Зелений скляний динозавр ручної роботи"
      onPointerDown={() => setIsPressed(true)}
      onPointerUp={() => setIsPressed(false)}
      onPointerLeave={() => setIsPressed(false)}
      onPointerCancel={() => setIsPressed(false)}
      onKeyDown={(e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          setIsPressed(true);
        }
      }}
      onKeyUp={() => setIsPressed(false)}
      className={`relative select-none cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#345B8D] ${className}`}
    >
      {/* Soft background blur aura right around the dino while pressed */}
      <div
        aria-hidden="true"
        className={`absolute -inset-4 pointer-events-none transition-opacity duration-150 ease-out ${
          isPressed ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
          maskImage:
            'radial-gradient(closest-side, rgba(0,0,0,0.95) 52%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(closest-side, rgba(0,0,0,0.95) 52%, transparent 100%)',
        }}
      />

      <img
        src="assets/aistudio/Glass_dino_3d_2df28bb1.png"
        alt="Зелений скляний динозавр ручної роботи"
        draggable={false}
        className="relative z-10 w-full h-auto object-contain block transition-transform duration-150 ease-out"
        style={{
          transform: isPressed ? 'scale(1.06)' : 'scale(1)',
          filter: isPressed
            ? 'drop-shadow(0px 0px 18px rgba(13, 41, 77, 0.34))'
            : 'drop-shadow(0px 0px 0px rgba(13, 41, 77, 0))',
        }}
      />
    </div>
  );
}

interface PunchedNoteCardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  titleVariant?: 'handwritten' | 'handwritten-centered' | 'jost-centered';
  bodyInset?: 'default' | 'wide';
  /** Keeps text at the same absolute size when the note itself is resized. */
  textScale?: number;
  /** Fine visual nudge for the title relative to the note artwork. */
  titleNudge?: { x: string; y: string };
  /** Fine visual nudge for the text block relative to the note artwork. */
  bodyNudge?: { x: string; y: string };
}

export function PunchedNoteCard({
  title,
  children,
  className = '',
  titleVariant = 'handwritten',
  bodyInset = 'default',
  textScale = 1,
  titleNudge,
  bodyNudge,
}: PunchedNoteCardProps) {
  return (
    <div
      className={`note-container relative w-full aspect-[280/318] select-none ${className}`}
    >
      <img
        src="assets/exclude_medium.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="w-full h-full object-contain block pointer-events-none"
      />

      {titleVariant === 'jost-centered' ? (
        <h3
          className="font-jost-semibold text-[#0D294D] text-center uppercase tracking-wider absolute z-10 w-full"
          style={{
            top: '21.5%',
            left: '0%',
            fontSize: `${7.5 * textScale}cqw`,
            transform: titleNudge
              ? `translate(${titleNudge.x}, ${titleNudge.y})`
              : undefined,
          }}
        >
          {title}
        </h3>
      ) : titleVariant === 'handwritten-centered' ? (
        <h3
          className="font-subhead text-[#0D294D] text-center font-normal leading-none whitespace-nowrap absolute z-10 w-full"
          style={{
            top: '21.5%',
            left: '0%',
            fontSize: `${12 * textScale}cqw`,
            transform: titleNudge
              ? `translate(${titleNudge.x}, ${titleNudge.y})`
              : undefined,
          }}
        >
          {title}
        </h3>
      ) : (
        <h3
          className="font-subhead text-[#0D294D] font-normal leading-none whitespace-nowrap absolute z-10"
          style={{
            top: '23.2%',
            left: '-21%',
            fontSize: `${14 * textScale}cqw`,
            transform: titleNudge
              ? `translate(${titleNudge.x}, ${titleNudge.y})`
              : undefined,
          }}
        >
          {title}
        </h3>
      )}

      {/* Larger body text with more cream space underneath */}
      <div
        className="font-regular text-[#0D294D] text-center absolute z-10 select-text"
        style={{
          top: titleVariant === 'handwritten' ? '39.5%' : '36.5%',
          left: bodyInset === 'wide' ? '18%' : '11.5%',
          right: bodyInset === 'wide' ? '18%' : '15.5%',
          fontSize: `${(titleVariant === 'jost-centered' ? 6.8 : 6.6) * textScale}cqw`,
          lineHeight: '1.65',
          transform: bodyNudge
            ? `translate(${bodyNudge.x}, ${bodyNudge.y})`
            : undefined,
        }}
      >
        {children}
      </div>
    </div>
  );
}

interface RuledNoteCardProps {
  variant: '6-lines' | '5-lines' | '4-lines' | '3-lines';
  children: React.ReactNode;
  className?: string;
}

export function RuledNoteCard({
  variant,
  children,
  className = '',
}: RuledNoteCardProps) {
  const imgSrc =
    variant === '6-lines'
      ? 'assets/aistudio/Sticky_note_1.2_d959618a.png'
      : variant === '5-lines'
        ? 'assets/sticky_note_5lines.png'
        : variant === '4-lines'
          ? 'assets/sticky_note_4lines.png'
          : 'assets/aistudio/Sticky_note_2.2_64424a5c.png';

  const aspectClass =
    variant === '6-lines'
      ? 'aspect-[386/313]'
      : variant === '5-lines'
        ? 'aspect-[386/275]'
        : variant === '4-lines'
          ? 'aspect-[386/237]'
          : 'aspect-[386/199]';

  const topPercent =
    variant === '6-lines'
      ? '22.36%'
      : variant === '5-lines'
        ? '25.45%'
        : variant === '4-lines'
          ? '29.54%'
          : '35.18%';

  return (
    <div className={`note-container relative w-full ${aspectClass} ${className}`}>
      <img
        src={imgSrc}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="w-full h-full object-contain block pointer-events-none select-none"
      />
      {/* Exact 38/386 = 9.8446cqw line-height matching the blue-line gap,
          placed strictly below the 50% opacity tape */}
      <div
        className="font-regular text-[#0D294D] absolute z-10"
        style={{
          top: topPercent,
          left: '24.5%',
          right: '-8.5%',
          fontSize: '4.0cqw',
          lineHeight: '9.8446cqw',
        }}
      >
        {children}
      </div>
    </div>
  );
}

const EDGE_DINOS = [
  {
    src: 'assets/aistudio/Round_dino_1_2b329801.png',
    sizeClass:
      'w-[28px] h-[48px] md:w-[50px] md:h-[84px] lg:w-[56px] lg:h-[94px]',
  },
  {
    src: 'assets/aistudio/Sitting_dino_1_41549255.png',
    sizeClass:
      'w-[34px] h-[38px] md:w-[50px] md:h-[56px] lg:w-[56px] lg:h-[63px]',
  },
  {
    src: 'assets/aistudio/Bigback_dino_1_95f67bc6.png',
    sizeClass:
      'w-[30px] h-[53px] md:w-[54px] md:h-[95px] lg:w-[60px] lg:h-[106px]',
  },
] as const;

export function EdgeGreenDinos({
  className = '',
  side = 'right',
}: {
  className?: string;
  side?: 'left' | 'right';
}) {
  const animRefs = useRef<(HTMLDivElement | null)[]>([]);
  const runningAnims = useRef<(Animation | null)[]>([]);

  const triggerJump = React.useCallback(
    (index: number) => {
      const el = animRefs.current[index];
      if (!el) return;

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      if (runningAnims.current[index]) {
        runningAnims.current[index]?.cancel();
      }

      const dir = side === 'left' ? 1 : -1;

      // Dinos stand along the screen edge, so jumping "up" off the edge moves away from that edge along X
      runningAnims.current[index] = el.animate(
        [
          {
            transform: 'translate3d(0px, 0, 0) rotate(0deg)',
            offset: 0,
            easing: 'ease-in',
          },
          {
            transform: `translate3d(${-2 * dir}px, 0, 0) rotate(${-2 * dir}deg)`,
            offset: 0.14,
            easing: 'ease-out',
          },
          {
            transform: `translate3d(${26 * dir}px, 0, 0) rotate(${7 * dir}deg)`,
            offset: 0.48,
            easing: 'ease-in-out',
          },
          {
            transform: `translate3d(${3 * dir}px, 0, 0) rotate(${1 * dir}deg)`,
            offset: 0.84,
            easing: 'ease-out',
          },
          {
            transform: 'translate3d(0px, 0, 0) rotate(0deg)',
            offset: 1,
          },
        ],
        { duration: 720 }
      );
    },
    [side]
  );

  React.useEffect(() => {
    const timeouts: number[] = [];

    const runWave = () => {
      EDGE_DINOS.forEach((_, idx) => {
        const t = window.setTimeout(() => triggerJump(idx), idx * 450);
        timeouts.push(t);
      });
    };

    const initialTimer = window.setTimeout(runWave, 2400);
    const interval = window.setInterval(runWave, 9500);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
      timeouts.forEach((t) => window.clearTimeout(t));
    };
  }, [triggerJump]);

  return (
    <div
      className={`flex flex-col ${
        side === 'left' ? 'items-start' : 'items-end'
      } gap-6 md:gap-7 lg:gap-9 select-none ${className}`}
    >
      {EDGE_DINOS.map((dino, idx) => (
        <button
          key={dino.src}
          type="button"
          onClick={() => triggerJump(idx)}
          aria-label="Стрибаючий зелений динозаврик"
          className={`bg-transparent border-0 p-0 cursor-pointer pointer-events-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#345B8D] ${dino.sizeClass}`}
        >
          <div
            ref={(node) => {
              animRefs.current[idx] = node;
            }}
            className={`w-full h-full will-change-transform flex items-center ${
              side === 'left' ? 'justify-start' : 'justify-end'
            }`}
          >
            <img
              src={dino.src}
              alt=""
              draggable={false}
              style={side === 'left' ? { transform: 'scaleX(-1)' } : undefined}
              className="w-full h-full object-contain block"
            />
          </div>
        </button>
      ))}
    </div>
  );
}
