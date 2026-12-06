import type { Locale } from '../../data/types';

export type TerminalTone = 'default' | 'accent' | 'muted' | 'strong';

export interface TerminalLine {
  text: string;
  tone?: TerminalTone;
}

export type TerminalEntry =
  | { kind: 'input'; command: string }
  | { kind: 'fastfetch' }
  | { kind: 'lines'; lines: TerminalLine[] };

export type TerminalResult =
  | { action: 'output'; lines: TerminalLine[] }
  | { action: 'fastfetch' }
  | { action: 'clear' }
  | { action: 'restore' }
  | { action: 'navigate'; href: string; lines: TerminalLine[] };

export interface TerminalContext {
  locale: Locale;
  history: string[];
}
