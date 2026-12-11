/** Inline SVG icons and the brand mark. Decorative unless given a title. */

/** A puzzle piece 11 x 11 with tabs on the top and right edges. */
export const PIECE = "M0 0h3.4a2.1 2.1 0 1 1 4.2 0H11v3.4a2.1 2.1 0 1 1 0 4.2V11H0z";

export function Mark({ className, title, light = false }: { className?: string; title?: string; light?: boolean }) {
  const ink = light ? "#ffffff" : "#1b2a5e";
  const cut = light ? "#16224d" : "#ffffff";
  return (
    <svg className={className} viewBox="0 0 48 48" role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <path d="M5 23.5 24 8l19 15.5" fill="none" stroke={ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 20.5V42h28V20.5" fill="none" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <g fill={light ? "#8d97b8" : "#c3cad9"} stroke={cut} strokeWidth="1.1" strokeLinejoin="round">
        <path d={PIECE} transform="translate(13 22)" />
        <path d={PIECE} transform="translate(24.5 22)" />
        <path d={PIECE} transform="translate(13 31)" />
      </g>
      <path d={PIECE} transform="translate(26.5 29.5) rotate(-9)" fill="#d0281b" stroke={cut} strokeWidth="1.1" strokeLinejoin="round" />
    </svg>
  );
}

/** The red last piece on its own (certificate row, CTA background). */
export function Piece({ className, color = "#c2271b" }: { className?: string; color?: string }) {
  return (
    <svg className={className} viewBox="-1 -3.2 15.4 15.4" aria-hidden="true">
      <path d={PIECE} fill={color} />
    </svg>
  );
}

export const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
  </svg>
);

export const ChevronIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 12 12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 4.5 6 8l3.5-3.5" />
  </svg>
);

export const MenuIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const CloseIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/** Line icons (24px grid, stroke = currentColor) for feature grids. */
const paths: Record<string, string> = {
  building: "M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M3 21h18M8 8h3M8 12h3M8 16h3M18 13h0M18 17h0",
  split: "M4 4h16v16H4zM12 4v16M4 12h8",
  community: "M3 21V11l5-4 5 4v10M13 21v-7l4-3 4 3v7M3 21h18M7 21v-4h2v4",
  scale: "M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z",
  shield: "M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6zM8.5 12l2.5 2.5L16 9.5",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  award: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 13.5 7 21l5-3 5 3-1.5-7.5",
  file: "M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8zM14 3v5h5M9 13h6M9 17h6",
  send: "M21 3 10 14M21 3l-7 18-4-7-7-4z",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
  stamp: "M5 21h14M6 17h12v-3a2 2 0 0 0-2-2h-1.5l-.5-3a3 3 0 1 0-4 0l-.5 3H8a2 2 0 0 0-2 2z",
  coins: "M9 8c3.9 0 7-1.3 7-3s-3.1-3-7-3-7 1.3-7 3 3.1 3 7 3zM2 5v4c0 1.7 3.1 3 7 3M2 9v4c0 1.7 3.1 3 7 3M16 12c3.9 0 6 1.3 6 3s-2.1 3-6 3-6-1.3-6-3 2.1-3 6-3zM10 15v4c0 1.7 2.7 3 6 3s6-1.3 6-3v-4",
  vote: "M4 14h16v7H4zM8 14V4h8v10M10.5 9l1.5 1.5L14.5 8",
  land: "M3 20h18M5 20V10l7-6 7 6v10M9 20v-6h6v6",
  handshake: "M11 17l2 2a1.4 1.4 0 0 0 2-2M13 15l2.5 2.5a1.4 1.4 0 0 0 2-2l-3.8-3.8a2 2 0 0 0-2.8 0l-.9.9a1.4 1.4 0 0 1-2-2l2.8-2.8a3 3 0 0 1 3.6-.5l.6.3a3 3 0 0 0 2.2.2L21 6M21 15l-2-2M3 6l2.7.7a3 3 0 0 0 2-.2l.9-.5M3 15l5.5 5.5a1.4 1.4 0 0 0 2-2",
  map: "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
  check: "M5 12.5l4.5 4.5L19 7.5",
};
export type IconName = keyof typeof paths;
export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg className={className ?? "icon"} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}
