'use client';

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef,
  type ReactNode,
} from 'react';

/* ── Colour stops: [B&W (0), Pastel (50), Bold (100)] ── */

const COLOR_STOPS: Record<string, [string, string, string]> = {
  surface:        ['#ffffff', '#ffffff', '#fffdf7'],
  'surface-alt':  ['#f7f7f7', '#f7f7f7', '#ffe156'],
  'on-surface':   ['#0a0a0a', '#0a0a0a', '#000000'],
  muted:          ['#6b6b6b', '#4a4a4a', '#1a1a1a'],
  outline:        ['#e0e0e0', '#bbbbbb', '#000000'],
  accent:         ['#0a0a0a', '#d4789a', '#ff6b9d'],
  'about-bg':     ['#f7f7f7', '#e8f4fd', '#7fdbff'],
  'education-bg': ['#f7f7f7', '#ede4ff', '#d4b8ff'],
  'certs-bg':     ['#f7f7f7', '#e8ffd0', '#baff29'],
  'neo-bg-pink':  ['#ffffff', '#ffe0e8', '#ffb3c6'],
  'neo-bg-yellow':['#ffffff', '#fff5c0', '#ffe156'],
  'neo-bg-lime':  ['#ffffff', '#e8ffc0', '#baff29'],
  'neo-bg-purple':['#ffffff', '#efe0ff', '#d4b8ff'],
  'neo-bg-orange':['#ffffff', '#ffe8cc', '#ffbe76'],
  'neo-bg-blue':  ['#ffffff', '#d4f0ff', '#7fdbff'],
  'shadow-color': ['#ffffff', '#aaaaaa', '#000000'],
  'chip-border':  ['#e0e0e0', '#999999', '#000000'],
};

const NUMERIC_STOPS: Record<string, [number, number, number]> = {
  'border-w':          [1, 2, 3],
  'radius-card':       [12, 6, 0],
  'shadow-offset':     [0, 3, 6],
  'chip-border-w':     [1, 1.5, 2],
  'chip-shadow-offset':[0, 1.5, 3],
  'chip-radius':       [20, 6, 0],
  'chip-weight':       [400, 550, 700],
};

/* ── Maths ── */

function hexToRgb(hex: string): [number, number, number] {
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ];
}

function rgbToHex(r: number, g: number, b: number): string {
  return (
    '#' +
    [r, g, b]
      .map((v) =>
        Math.round(Math.max(0, Math.min(255, v)))
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  );
}

function lerpColor(a: string, b: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(a);
  const [r2, g2, b2] = hexToRgb(b);
  return rgbToHex(r1 + (r2 - r1) * t, g1 + (g2 - g1) * t, b1 + (b2 - b1) * t);
}

function lerp3Color(stops: [string, string, string], v: number): string {
  return v <= 50
    ? lerpColor(stops[0], stops[1], v / 50)
    : lerpColor(stops[1], stops[2], (v - 50) / 50);
}

function lerp3Num(stops: [number, number, number], v: number): number {
  return v <= 50
    ? stops[0] + (stops[1] - stops[0]) * (v / 50)
    : stops[1] + (stops[2] - stops[1]) * ((v - 50) / 50);
}

/* ── Context ── */

interface ThemeContextType {
  intensity: number;
  setIntensity: (v: number) => void;
  snapIntensity: () => void;
  isGenZ: boolean;
}

const ThemeContext = createContext<ThemeContextType>({
  intensity: 0,
  setIntensity: () => {},
  snapIntensity: () => {},
  isGenZ: false,
});

const SNAP_POINTS = [0, 50, 100];
const SNAP_RANGE = 8;
const CLICK_THRESHOLDS = [50, 75];

function triggerClick() {
  /* haptic on mobile */
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    navigator.vibrate(12);
  }
  /* short tick sound via Web Audio */
  try {
    const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 1800;
    gain.gain.value = 0.08;
    osc.start();
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
    osc.stop(ctx.currentTime + 0.06);
  } catch {
    /* silent fallback */
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [intensity, setIntensityRaw] = useState(50);
  const intensityRef = useRef(0);
  const animRef = useRef<number>(0);
  const isGenZ = intensity >= 75;

  const setIntensity = useCallback((v: number) => {
    const clamped = Math.max(0, Math.min(100, v));
    const prev = intensityRef.current;

    /* detect threshold crossing → click */
    for (const t of CLICK_THRESHOLDS) {
      if ((prev < t && clamped >= t) || (prev >= t && clamped < t)) {
        triggerClick();
        break;
      }
    }

    setIntensityRaw(clamped);
    intensityRef.current = clamped;
  }, []);

  const snapIntensity = useCallback(() => {
    const current = intensityRef.current;
    let target = current;
    for (const sp of SNAP_POINTS) {
      if (Math.abs(current - sp) <= SNAP_RANGE) {
        target = sp;
        break;
      }
    }
    if (target === current) return;

    cancelAnimationFrame(animRef.current);
    const start = current;
    const diff = target - start;
    const duration = 200;
    const t0 = performance.now();

    const animate = (now: number) => {
      const t = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(start + diff * eased);
      setIntensityRaw(val);
      intensityRef.current = val;
      if (t < 1) animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);
  }, []);

  /* ── Apply CSS variables whenever intensity changes ── */
  useEffect(() => {
    const root = document.documentElement;

    for (const [key, stops] of Object.entries(COLOR_STOPS)) {
      root.style.setProperty(`--${key}`, lerp3Color(stops, intensity));
    }

    const borderW = lerp3Num(NUMERIC_STOPS['border-w'], intensity);
    const radiusCard = lerp3Num(NUMERIC_STOPS['radius-card'], intensity);
    const shadowOffset = lerp3Num(NUMERIC_STOPS['shadow-offset'], intensity);
    const chipBorderW = lerp3Num(NUMERIC_STOPS['chip-border-w'], intensity);
    const chipShadowOff = lerp3Num(NUMERIC_STOPS['chip-shadow-offset'], intensity);
    const chipRadius = lerp3Num(NUMERIC_STOPS['chip-radius'], intensity);
    const chipWeight = lerp3Num(NUMERIC_STOPS['chip-weight'], intensity);

    root.style.setProperty('--border-w', `${borderW}px`);
    root.style.setProperty('--radius-card', `${radiusCard}px`);
    root.style.setProperty('--chip-border-w', `${chipBorderW}px`);
    root.style.setProperty('--chip-radius', `${chipRadius}px`);
    root.style.setProperty('--chip-weight', `${Math.round(chipWeight)}`);

    const shadowColor = lerp3Color(COLOR_STOPS['shadow-color'], intensity);
    if (shadowOffset < 0.5) {
      root.style.setProperty('--shadow-card', 'none');
      root.style.setProperty('--chip-shadow', 'none');
      root.style.setProperty('--card-hover-shadow', 'none');
    } else {
      const so = shadowOffset.toFixed(1);
      root.style.setProperty('--shadow-card', `${so}px ${so}px 0px ${shadowColor}`);
      const cso = chipShadowOff.toFixed(1);
      root.style.setProperty('--chip-shadow', `${cso}px ${cso}px 0px ${shadowColor}`);
      root.style.setProperty(
        '--card-hover-shadow',
        `${(shadowOffset + 2).toFixed(1)}px ${(shadowOffset + 2).toFixed(1)}px 0px ${shadowColor}`,
      );
    }

    root.style.setProperty('--chip-border-color', lerp3Color(COLOR_STOPS['chip-border'], intensity));

    /* font switch */
    root.classList.toggle('genz-font', isGenZ);

    /* hover effect class */
    root.classList.toggle('neo-hover', intensity > 20);
  }, [intensity, isGenZ]);

  return (
    <ThemeContext.Provider value={{ intensity, setIntensity, snapIntensity, isGenZ }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
