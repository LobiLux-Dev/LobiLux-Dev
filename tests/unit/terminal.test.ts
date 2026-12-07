import { describe, expect, it } from 'vitest';
import { terminalMark } from '../../src/lib/terminal/mark';
import {
  commandNames,
  getTerminalIdentityFields,
  parseTerminalInput,
  runTerminalCommand,
} from '../../src/lib/terminal/registry';

const context = { locale: 'en' as const, history: ['whoami'] };

describe('terminal mark', () => {
  it('is the exact eight-line, left-aligned L', () => {
    const lines = terminalMark.split('\n');
    expect(lines).toHaveLength(8);
    expect(lines.slice(0, 6)).toEqual(['██', '██', '██', '██', '██', '██']);
    expect(lines.slice(6)).toEqual(['████████', '████████']);
    expect(lines.every((line) => !line.startsWith(' '))).toBe(true);
  });
});

describe('terminal parser', () => {
  it('accepts bounded commands', () => {
    expect(parseTerminalInput('  whoami  ')).toEqual({ name: 'whoami', args: [] });
    expect(parseTerminalInput('cd projects')).toEqual({ name: 'cd', args: ['projects'] });
  });

  it('rejects empty, oversized, and too many tokens', () => {
    expect(parseTerminalInput('')).toBeNull();
    expect(parseTerminalInput('x'.repeat(65))).toBeNull();
    expect(parseTerminalInput('one two three four five')).toBeNull();
  });

  it('does not expose arbitrary commands', () => {
    expect(commandNames).toContain('help');
    expect(commandNames).not.toContain('eval');
    expect(commandNames).not.toContain('sudo');
    expect(commandNames).not.toContain('rm');
  });
});

describe('terminal registry', () => {
  it('renders identity from canonical data', () => {
    const fields = getTerminalIdentityFields('en');
    expect(fields.find((field) => field.label === 'Name')?.value).toBe('José Luis Sánchez Vázquez');
    expect(fields.find((field) => field.label === 'Alias')?.value).toBe('LobiLux');
  });

  it('lists public commands in help', () => {
    const result = runTerminalCommand('help', context);
    expect(result.action).toBe('output');
    if (result.action === 'output') {
      const text = result.lines.map((line) => line.text).join('\n');
      expect(text).toContain('fastfetch');
      expect(text).toContain('whoami');
      expect(text).toContain('stack');
      expect(text).toContain('clear');
      expect(result.lines.length).toBeLessThan(20);
    }
  });

  it('handles fastfetch, clear, restore, and unknown commands', () => {
    expect(runTerminalCommand('fastfetch', context).action).toBe('fastfetch');
    expect(runTerminalCommand('clear', context).action).toBe('clear');
    expect(runTerminalCommand('exit', context).action).toBe('restore');
    const unknown = runTerminalCommand('deploy', context);
    expect(unknown.action).toBe('output');
    if (unknown.action === 'output') {
      expect(unknown.lines[0]?.text).toContain('deploy');
    }
  });

  it('navigates only to allowlisted routes', () => {
    const projects = runTerminalCommand('cd projects', context);
    expect(projects.action).toBe('navigate');
    if (projects.action === 'navigate') expect(projects.href).toBe('/projects');

    const contact = runTerminalCommand('cd contact', context);
    expect(contact.action).toBe('navigate');
    if (contact.action === 'navigate') expect(contact.href).toBe('/#contact');

    const blocked = runTerminalCommand('cd https://example.com', context);
    expect(blocked.action).toBe('output');
  });

  it('keeps stack and project output bounded', () => {
    const stack = runTerminalCommand('stack', context);
    const projects = runTerminalCommand('projects', context);
    if (stack.action === 'output') expect(stack.lines.length).toBeLessThanOrEqual(10);
    if (projects.action === 'output') expect(projects.lines.length).toBeLessThanOrEqual(5);
  });

  it('does not point a résumé command at a nonexistent file', () => {
    const result = runTerminalCommand('cat resume.pdf', context);
    expect(result.action).toBe('output');
    if (result.action === 'output') {
      expect(result.lines[0]?.text).toContain('not available yet');
    }
  });

  it('localizes responses', () => {
    const result = runTerminalCommand('help', { locale: 'es', history: [] });
    if (result.action === 'output') {
      expect(result.lines[0]?.text).toBe('Comandos disponibles');
    }
  });
});
