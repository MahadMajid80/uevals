import { PIECE } from "./Icons";
import { BRAND } from "@/lib/site";

/**
 * Homepage preloader (about 2.8 s, every visit): the house outline of the mark draws itself,
 * the grey pieces settle in, then the red "last piece" flies in and locks into place before the
 * navy curtain lifts away. Pure CSS timing, so it clears itself without JavaScript; it never
 * blocks the pointer and is decorative (aria-hidden). Reduced motion: a short static hold.
 */
export function Preloader() {
  return (
    <div className="preloader" aria-hidden="true">
      <div className="preloader__inner">
        <svg className="preloader__mark" viewBox="0 0 48 48" width="112" height="112">
          <path className="pl-line pl-roof" pathLength={1} d="M5 23.5 24 8l19 15.5" />
          <path className="pl-line pl-walls" pathLength={1} d="M10 20.5V42h28V20.5" />
          <g transform="translate(13 22)">
            <path className="pl-piece pl-p1" d={PIECE} />
          </g>
          <g transform="translate(24.5 22)">
            <path className="pl-piece pl-p2" d={PIECE} />
          </g>
          <g transform="translate(13 31)">
            <path className="pl-piece pl-p3" d={PIECE} />
          </g>
          <g transform="translate(26.5 29.5) rotate(-9)">
            <circle className="pl-ring" cx="5.5" cy="5.5" r="7" />
            <path className="pl-last" d={PIECE} />
          </g>
        </svg>
        <p className="preloader__word">
          <span>{BRAND.name}</span>
        </p>
        <p className="preloader__tag">{BRAND.tagline}</p>
        <span className="preloader__bar" />
      </div>
    </div>
  );
}
