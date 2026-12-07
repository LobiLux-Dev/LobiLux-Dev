/* eslint-disable jsx-a11y-x/no-noninteractive-tabindex -- the scrollable terminal output must be keyboard focusable (WCAG 2.1.1). */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import type { Locale } from '../../data/types';
import { t } from '../../i18n/ui';
import { getTerminalIdentityFields, runTerminalCommand } from '../../lib/terminal/registry';
import { terminalMark } from '../../lib/terminal/mark';
import type { TerminalEntry, TerminalLine } from '../../lib/terminal/types';

interface Props {
  locale: Locale;
}

const swatches = [
  '#1C1C1C',
  '#E85A28',
  '#34D399',
  '#FBBF24',
  '#38BDF8',
  '#5A5A5A',
  '#22D3EE',
  '#F5F5F5',
];

function Prompt({ command }: { command?: string }) {
  return (
    <div className="terminal__prompt">
      <span className="terminal__user">lobilux@archlinux</span>
      <span>:</span>
      <span className="terminal__tilde">~</span>
      <span className="terminal__dollar">$</span>
      {command !== undefined && <span>&nbsp;{command}</span>}
    </div>
  );
}

function Line({ line }: { line: TerminalLine }) {
  return (
    <div className={`terminal__line terminal__line--${line.tone ?? 'default'}`}>{line.text}</div>
  );
}

function Fastfetch({ locale }: { locale: Locale }) {
  const fields = getTerminalIdentityFields(locale);
  return (
    <>
      <div className="terminal__fastfetch">
        <pre className="terminal__mark" aria-hidden="true">
          {terminalMark}
        </pre>
        <dl className="terminal__identity">
          {fields.map((field) => (
            <div key={field.label} className="terminal__identity-row">
              <dt>{field.label}:</dt>
              <dd>{field.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="terminal__swatches" aria-hidden="true">
        {swatches.map((color) => (
          <span key={color} className="terminal__swatch" style={{ backgroundColor: color }} />
        ))}
      </div>
    </>
  );
}

function Entry({ entry, locale }: { entry: TerminalEntry; locale: Locale }) {
  if (entry.kind === 'input') {
    return (
      <div className="terminal__block">
        <Prompt command={entry.command} />
      </div>
    );
  }

  if (entry.kind === 'fastfetch') {
    return (
      <div className="terminal__block">
        <Fastfetch locale={locale} />
      </div>
    );
  }

  return (
    <div className="terminal__block">
      {entry.lines.map((line, index) => (
        <Line key={`${line.text}-${index}`} line={line} />
      ))}
    </div>
  );
}

export default function Terminal({ locale }: Props) {
  const [entries, setEntries] = useState<TerminalEntry[]>([
    { kind: 'input', command: 'fastfetch' },
    { kind: 'fastfetch' },
  ]);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const mirrorRef = useRef<HTMLSpanElement>(null);
  const firstRender = useRef(true);
  const [focused, setFocused] = useState(false);
  const [caretLeft, setCaretLeft] = useState(0);
  const [caretVisible, setCaretVisible] = useState(true);
  const [autofocusEnabled, setAutofocusEnabled] = useState(true);
  const autofocusEnabledRef = useRef(true);
  const dismissedRef = useRef(false);

  const syncCaret = () => {
    const input = inputRef.current;
    const mirror = mirrorRef.current;
    if (!input || !mirror) return;
    const start = input.selectionStart ?? 0;
    const end = input.selectionEnd ?? start;
    mirror.textContent = input.value.slice(0, start);
    const mirrorWidth = mirror.getBoundingClientRect().width;
    const maxLeft = Math.max(0, input.clientWidth - 7);
    const rawLeft = mirrorWidth - 4 - input.scrollLeft;
    setCaretLeft(Math.max(0, Math.min(rawLeft, maxLeft)));
    setCaretVisible(start === end && (focused || input.value === ''));
  };

  useLayoutEffect(() => {
    syncCaret();
  }, [value, focused]);

  useEffect(() => {
    const sync = () => syncCaret();
    document.fonts.ready.then(sync).catch(() => undefined);
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, []);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem('lobilux-terminal-autofocus');
    } catch {
      // Storage can be unavailable in private contexts; default to enabled.
    }
    const enabled = stored !== 'off';
    autofocusEnabledRef.current = enabled;
    setAutofocusEnabled(enabled);
    if (!enabled) return;

    const eligible =
      document.querySelector('.home-hero') !== null &&
      window.matchMedia('(min-width: 768px) and (pointer: fine)').matches &&
      !window.location.hash &&
      window.scrollY === 0 &&
      document.activeElement !== null &&
      (document.activeElement === document.body ||
        document.activeElement === document.documentElement);
    if (!eligible) return;

    const navigation = performance.getEntriesByType('navigation')[0] as
      PerformanceNavigationTiming | undefined;
    if (navigation?.type === 'reload' || navigation?.type === 'back_forward') return;

    let cancelled = false;
    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (cancelled || dismissedRef.current || !autofocusEnabledRef.current) return;
        if (document.activeElement && document.activeElement !== document.body) return;
        if (window.location.hash || window.scrollY > 0 || !document.hasFocus()) return;
        inputRef.current?.focus({ preventScroll: true });
      });
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.isComposing || event.key.length !== 1 || event.key === ' ') return;
      if (
        !autofocusEnabledRef.current ||
        dismissedRef.current ||
        !window.matchMedia('(min-width: 768px) and (pointer: fine)').matches
      ) {
        return;
      }
      const target = event.target;
      if (
        target instanceof Element &&
        target.closest(
          'input, textarea, select, button, a, summary, [contenteditable="true"], [role="textbox"], [role="combobox"], [role="listbox"]',
        )
      ) {
        return;
      }
      if (
        document.activeElement &&
        document.activeElement !== document.body &&
        document.activeElement !== document.documentElement
      ) {
        return;
      }
      const hero = document.querySelector('.home-hero');
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top >= window.innerHeight) return;

      event.preventDefault();
      const input = inputRef.current;
      if (!input) return;
      input.focus({ preventScroll: true });
      setValue((current) => current + event.key);
      requestAnimationFrame(() => {
        input.setSelectionRange(input.value.length, input.value.length);
        syncCaret();
      });
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const output = outputRef.current;
    if (!output) return;
    if (firstRender.current) {
      firstRender.current = false;
      output.scrollTop = 0;
      return;
    }
    output.scrollTop = output.scrollHeight;
  }, [entries]);

  const submit = () => {
    const command = value.trim();
    if (!command) return;

    setHistory((current) => [...current.slice(-49), command]);
    setHistoryIndex(null);
    setValue('');

    const result = runTerminalCommand(command, { locale, history });

    if (result.action === 'clear') {
      setEntries([]);
      return;
    }

    if (result.action === 'restore') {
      setEntries([{ kind: 'input', command: 'fastfetch' }, { kind: 'fastfetch' }]);
      return;
    }

    if (result.action === 'navigate') {
      setEntries((current) => [
        ...current,
        { kind: 'input', command },
        { kind: 'lines', lines: result.lines },
      ]);
      if (typeof window !== 'undefined') {
        if (result.href.startsWith('#')) window.location.hash = result.href;
        else window.location.assign(result.href);
      }
      return;
    }

    setEntries((current) => [
      ...current,
      { kind: 'input', command },
      result.action === 'fastfetch'
        ? { kind: 'fastfetch' }
        : { kind: 'lines', lines: result.lines },
    ]);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      submit();
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (history.length === 0) return;
      const next = historyIndex === null ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(next);
      setValue(history[next] ?? '');
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (history.length === 0 || historyIndex === null) return;
      const next = historyIndex + 1;
      if (next >= history.length) {
        setHistoryIndex(null);
        setValue('');
        return;
      }
      setHistoryIndex(next);
      setValue(history[next] ?? '');
      return;
    }

    if (event.key === 'Escape') {
      dismissedRef.current = true;
      event.currentTarget.blur();
      return;
    }

    if (event.key.toLowerCase() === 'l' && event.ctrlKey) {
      event.preventDefault();
      setEntries([]);
    }
  };

  const toggleAutofocus = () => {
    const next = !autofocusEnabledRef.current;
    autofocusEnabledRef.current = next;
    setAutofocusEnabled(next);
    try {
      window.localStorage.setItem('lobilux-terminal-autofocus', next ? 'on' : 'off');
    } catch {
      // Storage can be unavailable in private contexts; the session preference still applies.
    }
  };

  return (
    <section className="terminal" aria-label={t(locale, 'terminal.regionLabel')}>
      <div className="terminal__bar">
        <div className="terminal__bar-left">
          <span className="terminal__dot" aria-hidden="true" />
          <span className="terminal__dot" aria-hidden="true" />
          <span className="terminal__dot" aria-hidden="true" />
          <span className="terminal__title">{t(locale, 'terminal.title')}</span>
        </div>
        <span className="terminal__meta">{t(locale, 'terminal.meta')}</span>
      </div>

      <div className="terminal__body">
        <div
          className="terminal__output"
          ref={outputRef}
          role="log"
          tabIndex={0}
          aria-live="polite"
          aria-relevant="additions"
          aria-label={t(locale, 'terminal.outputLabel')}
        >
          {entries.map((entry, index) => (
            <Entry key={`${entry.kind}-${index}`} entry={entry} locale={locale} />
          ))}
        </div>

        <form className="terminal__input-row" onSubmit={submit}>
          <Prompt />
          <label className="sr-only" htmlFor="terminal-input">
            {t(locale, 'terminal.inputLabel')}
          </label>
          <span className="terminal__input-wrap">
            <span ref={mirrorRef} className="terminal__mirror" aria-hidden="true" />
            <input
              id="terminal-input"
              ref={inputRef}
              className="terminal__input"
              type="text"
              value={value}
              onChange={(event) => setValue(event.target.value)}
              onKeyDown={onKeyDown}
              onKeyUp={syncCaret}
              onSelect={syncCaret}
              onClick={syncCaret}
              onFocus={() => {
                dismissedRef.current = false;
                setFocused(true);
              }}
              onBlur={() => setFocused(false)}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              maxLength={64}
            />
            {caretVisible && (
              <span
                className="terminal__caret"
                aria-hidden="true"
                style={{ transform: `translateX(${caretLeft}px)` }}
              />
            )}
          </span>
        </form>

        <div className="terminal__hint">
          <span>{t(locale, 'terminal.hint')}</span>
          <button className="terminal__autofocus-toggle" type="button" onClick={toggleAutofocus}>
            {autofocusEnabled
              ? t(locale, 'terminal.autofocus.disable')
              : t(locale, 'terminal.autofocus.enable')}
          </button>
        </div>
      </div>
    </section>
  );
}
