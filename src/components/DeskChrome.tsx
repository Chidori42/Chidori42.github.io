import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

export function ClipboardClip() {
  return (
    <div
      className="pointer-events-none select-none relative z-20 mx-auto -mb-8 flex flex-col items-center no-print"
      aria-hidden="true"
    >
      <svg viewBox="0 0 260 66" className="h-14 w-56 sm:h-16 sm:w-64 drop-shadow-[0_6px_8px_rgba(0,0,0,0.34)]">
        <defs>
          <linearGradient id="clipMetal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f3f4f6" />
            <stop offset="28%" stopColor="#c5cbd3" />
            <stop offset="52%" stopColor="#8d96a3" />
            <stop offset="76%" stopColor="#e3e7ec" />
            <stop offset="100%" stopColor="#6c7480" />
          </linearGradient>
          <linearGradient id="clipMetalBar" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#9aa3af" />
            <stop offset="25%" stopColor="#eef1f4" />
            <stop offset="50%" stopColor="#a7b0bd" />
            <stop offset="78%" stopColor="#f5f7f9" />
            <stop offset="100%" stopColor="#77808d" />
          </linearGradient>
        </defs>
        <path
          d="M104 20 C104 6, 156 6, 156 20"
          fill="none"
          stroke="url(#clipMetal)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <rect x="74" y="14" width="112" height="18" rx="6" fill="url(#clipMetalBar)" stroke="#5f6772" strokeWidth="1" />
        <circle cx="88" cy="23" r="4" fill="#6d7682" stroke="#dce1e7" strokeWidth="1" />
        <circle cx="172" cy="23" r="4" fill="#6d7682" stroke="#dce1e7" strokeWidth="1" />
        <path
          d="M28 32 L232 32 C240 32, 245 38, 245 45 L245 50 C245 56, 240 60, 232 60 L28 60 C20 60, 15 56, 15 50 L15 45 C15 38, 20 32, 28 32 Z"
          fill="url(#clipMetal)"
          stroke="#565e68"
          strokeWidth="1"
        />
        <rect x="34" y="51" width="192" height="4" rx="2" fill="#4b535d" opacity="0.7" />
        <rect x="32" y="35" width="196" height="3" rx="1.5" fill="#ffffff" opacity="0.55" />
      </svg>
    </div>
  );
}

export function BrassPaperclip({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 86"
      className={`pointer-events-none select-none drop-shadow-[0_3px_3px_rgba(0,0,0,0.28)] ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="brassClip" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d9c39b" />
          <stop offset="40%" stopColor="#9e8560" />
          <stop offset="75%" stopColor="#e5d2b0" />
          <stop offset="100%" stopColor="#776142" />
        </linearGradient>
      </defs>
      <path
        d="M12 24 L12 66 C12 75, 25 75, 25 66 L25 14 C25 5, 7 5, 7 14 L7 68 C7 81, 30 81, 30 68 L30 20"
        fill="none"
        stroke="url(#brassClip)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function RedPushpin({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 42"
      className={`pointer-events-none select-none drop-shadow-[0_3px_3px_rgba(0,0,0,0.26)] ${className}`}
      aria-hidden="true"
    >
      <path d="M18 24 L15 39" stroke="#5a6069" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="18" cy="14" r="9.5" fill="#c83e2b" />
      <circle cx="15" cy="11" r="3.2" fill="#f78b80" opacity="0.82" />
      <circle cx="18" cy="14" r="9.5" fill="none" stroke="#8f2416" strokeWidth="1" />
    </svg>
  );
}

export function MaskingTape({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`masking-tape pointer-events-none select-none h-4 w-14 rounded-[1px] ${className}`}
    />
  );
}

export function HighlighterTitle({
  children,
  id,
  className = '',
}: {
  children: string;
  id?: string;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={`highlighter-yellow text-[2rem] leading-tight font-bold text-[#1c222c] ${className}`}
      style={{ fontFamily: 'var(--font-hand)' }}
    >
      {children}
    </h2>
  );
}

export function CircledInkWord({ children }: { children: string }) {
  return (
    <span className="relative inline-block px-2 py-0.5 text-[#1c222c]">
      <span className="relative z-10">{children}</span>
      <svg
        viewBox="0 0 180 56"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-2 -inset-y-1.5 h-[calc(100%+12px)] w-[calc(100%+16px)] text-[#c83e2b]"
        aria-hidden="true"
      >
        <path
          d="M18 30 C16 11, 70 6, 134 10 C172 12, 174 37, 145 45 C106 55, 32 51, 14 35 C4 26, 22 14, 52 10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export function QrCodeStamp({ value }: { value: string }) {
  const [svgMarkup, setSvgMarkup] = useState<string>('');

  useEffect(() => {
    let active = true;
    QRCode.toString(value, {
      type: 'svg',
      margin: 1,
      width: 84,
      color: {
        dark: '#1c222c',
        light: '#ffffff',
      },
    })
      .then((svg) => {
        if (active) {
          setSvgMarkup(svg);
        }
      })
      .catch(() => {
        if (active) {
          setSvgMarkup('');
        }
      });

    return () => {
      active = false;
    };
  }, [value]);

  return (
    <a
      href={value}
      target="_blank"
      rel="noreferrer"
      className="flex flex-col items-center justify-center rounded border border-[#1c222c]/25 bg-white p-1.5 transition-transform duration-150 hover:scale-[1.03]"
      aria-label={`Open portfolio: ${value}`}
    >
      {svgMarkup ? (
        <div
          className="h-[74px] w-[74px] [&>svg]:h-full [&>svg]:w-full"
          dangerouslySetInnerHTML={{ __html: svgMarkup }}
        />
      ) : (
        <div className="flex h-[74px] w-[74px] items-center justify-center bg-[#f4f2ec] text-[10px] font-mono text-[#4a5568]">
          QR
        </div>
      )}
    </a>
  );
}
