/* eslint-disable jsx-a11y-x/no-noninteractive-tabindex -- the scrollable terminal output must be keyboard focusable (WCAG 2.1.1). */
import { useEffect, useRef, useState } from 'react';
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
    <div className="terminal__fastfetch">
      <div>
        <pre className="terminal__mark" aria-hidden="true">
          {terminalMark}
        </pre>
        <div className="terminal__swatches" aria-hidden="true">
          {swatches.map((color) => (
            <span key={color} className="terminal__swatch" style={{ backgroundColor: color }} />
          ))}
        </div>
      </div>
      <dl className="terminal__identity">
        {fields.map((field) => (
          <div key={field.label} className="terminal__identity-row">
            <dt>{field.label}:</dt>
            <dd>{field.value}</dd>
          </div>
        ))}
      </dl>
    </div>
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

  useEffect(() => {
    const output = outputRef.current;
    if (output) output.scrollTop = output.scrollHeight;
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
      if (typeof window !== 'undefined') window.location.hash = result.href;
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
      event.currentTarget.blur();
      return;
    }

    if (event.key.toLowerCase() === 'l' && event.ctrlKey) {
      event.preventDefault();
      setEntries([]);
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
          <input
            id="terminal-input"
            ref={inputRef}
            className="terminal__input"
            type="text"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={onKeyDown}
            placeholder={t(locale, 'terminal.placeholder')}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            maxLength={64}
          />
          {!value && <span className="terminal__cursor" aria-hidden="true" />}
        </form>

        <div className="terminal__hint">
          <span>{t(locale, 'terminal.hint')}</span>
          <span>{t(locale, 'terminal.formHint')}</span>
        </div>
      </div>
    </section>
  );
}
