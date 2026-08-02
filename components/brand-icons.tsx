import type { SVGProps } from "react";

/**
 * Full-colour brand badges as inline SVG.
 *
 * These replace the old PNGs (Instagram_icon.png alone was 1.3 MB). As vectors
 * they are pixel-perfect at any density, need zero network requests, and cost
 * about 1 KB of HTML each. Proportions and official brand colours are kept
 * unchanged — only the delivery format differs.
 *
 * `id` suffixes are required because gradient ids are document-global; two
 * instances of the same icon would otherwise share (and clobber) one gradient.
 */

export function TelegramBadge({
  id = "tg",
  ...props
}: SVGProps<SVGSVGElement> & { id?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" {...props}>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#37BBFE" />
          <stop offset="100%" stopColor="#007DBB" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="24" fill={`url(#${id}-bg)`} />
      <path
        fill="#fff"
        d="M10.9 23.2c7-3 11.6-5 14-6 6.6-2.8 8-3.3 8.9-3.3.2 0 .6 0 .9.3.2.2.3.5.3.7 0 .2 0 .6.1.9-.3 3.2-1.6 11-2.3 14.6-.3 1.5-.9 2-1.4 2.1-1.2.1-2.1-.8-3.3-1.5-1.8-1.2-2.9-2-4.6-3.1-2-1.3-.7-2 .4-3.2.3-.3 5.4-4.9 5.5-5.3v-.4c-.1-.1-.2-.1-.4 0-.2 0-3 2-8.5 5.7-.8.5-1.5.8-2.2.8-.7 0-2.1-.4-3.2-.8-1.3-.4-2.3-.6-2.2-1.4 0-.4.6-.8 1.7-1.2z"
      />
    </svg>
  );
}

export function InstagramBadge({
  id = "ig",
  ...props
}: SVGProps<SVGSVGElement> & { id?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" {...props}>
      <defs>
        {/* Instagram's mesh gradient, flattened to the radial ramp the brand
            guidelines publish for single-colour-space use. Origin sits at the
            bottom-left corner, as in the official mark. */}
        <radialGradient id={`${id}-bg`} cx="0.28" cy="1.02" r="1.2">
          <stop offset="0%" stopColor="#FFDD55" />
          <stop offset="18%" stopColor="#FFB13D" />
          <stop offset="34%" stopColor="#FA7E1E" />
          <stop offset="50%" stopColor="#F04B55" />
          <stop offset="66%" stopColor="#D62976" />
          <stop offset="82%" stopColor="#962FBF" />
          <stop offset="100%" stopColor="#4F5BD5" />
        </radialGradient>
      </defs>
      <rect width="48" height="48" rx="13" fill={`url(#${id}-bg)`} />
      <path
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        d="M17 10.5h14A6.5 6.5 0 0 1 37.5 17v14a6.5 6.5 0 0 1-6.5 6.5H17a6.5 6.5 0 0 1-6.5-6.5V17A6.5 6.5 0 0 1 17 10.5Z"
      />
      <circle cx="24" cy="24" r="6.6" fill="none" stroke="#fff" strokeWidth="3" />
      <circle cx="32.2" cy="15.8" r="2.1" fill="#fff" />
    </svg>
  );
}

export function PhoneBadge({
  id = "ph",
  ...props
}: SVGProps<SVGSVGElement> & { id?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" {...props}>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="13" fill={`url(#${id}-bg)`} />
      <path
        fill="#fff"
        d="M18.4 12.3c.8-.2 1.6.2 2 .9l2.4 4.3c.4.7.3 1.6-.3 2.1l-2 1.9c-.3.3-.4.7-.2 1.1a17 17 0 0 0 5.1 5.1c.4.2.8.1 1.1-.2l1.9-2c.5-.6 1.4-.7 2.1-.3l4.3 2.4c.7.4 1.1 1.2.9 2l-.8 3.3c-.2.9-1 1.5-1.9 1.5A21.9 21.9 0 0 1 12.6 15c0-.9.6-1.7 1.5-1.9z"
      />
    </svg>
  );
}
