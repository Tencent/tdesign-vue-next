import { createApp } from 'vue';
import { describe, it, expect, vi, afterEach } from 'vitest';
import TDesign, { Table, PrimaryTable, tableInternalKey } from '../index';

const invalidPluginWarning = 'must either be a function or an object with an "install" function';
const duplicatePluginWarning = 'Plugin has already been applied';

describe('install', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('registers components without invalid-plugin or duplicate-plugin warnings', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const app = createApp({ render: (): null => null });

    app.use(TDesign);

    const messages = warn.mock.calls.map((args) => args.join(' '));
    expect(messages.filter((m) => m.includes(invalidPluginWarning))).toEqual([]);
    expect(messages.filter((m) => m.includes(duplicatePluginWarning))).toEqual([]);

    // components are still registered
    expect(app.component('TButton')).toBeTruthy();
    // Table is an alias of PrimaryTable and must be registered only once
    expect(Table).toBe(PrimaryTable);
    expect(app.component('TTable')).toBeTruthy();
    // the non-plugin injection key export is preserved
    expect(typeof tableInternalKey).toBe('symbol');
  });
});
