// @ts-nocheck
import { getCurrentRowByKey } from '../utils';

describe('getCurrentRowByKey', () => {
  const columns = [
    { colKey: 'group-a', children: [{ colKey: 'a-1' }, { colKey: 'a-2' }] },
    { colKey: 'group-b', children: [{ colKey: 'b-1', children: [{ colKey: 'b-1-1' }] }] },
    { colKey: 'plain' },
  ];

  it('finds a column in a later group', () => {
    expect(getCurrentRowByKey(columns, 'b-1')?.colKey).toBe('b-1');
    expect(getCurrentRowByKey(columns, 'b-1-1')?.colKey).toBe('b-1-1');
  });

  it('still finds top-level and first-group columns', () => {
    expect(getCurrentRowByKey(columns, 'plain')?.colKey).toBe('plain');
    expect(getCurrentRowByKey(columns, 'a-2')?.colKey).toBe('a-2');
  });

  it('returns undefined for an unknown key', () => {
    expect(getCurrentRowByKey(columns, 'missing')).toBeUndefined();
  });
});
