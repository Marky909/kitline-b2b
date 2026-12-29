import { describe, expect, it } from 'vitest';
import { parseQuickOrderCsv } from '@/domain/csv';

describe('domain/csv', () => {
  it('strips header, normalizes SKU case, and aggregates duplicates', () => {
    const csv = `SKU,QTY
acm07-m,10
ACM07-L,15
acm07-m,5
`;
    const result = parseQuickOrderCsv(csv);
    expect(result.errors).toHaveLength(0);
    expect(result.entries).toEqual([
      { sku: 'ACM07-M', quantity: 15 },
      { sku: 'ACM07-L', quantity: 15 },
    ]);
  });

  it('reports line-level errors without discarding valid entries', () => {
    const csv = `BADLINE
ACM07-S,abc
ACM07-XL,-3
BRA02-L,12`;
    const result = parseQuickOrderCsv(csv);
    expect(result.entries).toEqual([{ sku: 'BRA02-L', quantity: 12 }]);
    expect(result.errors).toHaveLength(3);
    expect(result.errors[0]?.lineNumber).toBe(1);
    expect(result.errors[1]?.lineNumber).toBe(2);
    expect(result.errors[2]?.lineNumber).toBe(3);
  });
});
