export interface CsvQuickOrderEntry {
  sku: string;
  quantity: number;
}

export interface CsvQuickOrderError {
  lineNumber: number;
  raw: string;
  message: string;
}

export interface CsvQuickOrderResult {
  entries: CsvQuickOrderEntry[];
  errors: CsvQuickOrderError[];
}

/**
 * Parses CSV bulk-order input (`SKU,QTY`), strips optional header row,
 * aggregates duplicate SKUs, and reports line-level validation issues.
 */
export function parseQuickOrderCsv(csvText: string): CsvQuickOrderResult {
  const lines = csvText.split(/\r?\n/);
  const aggregated = new Map<string, number>();
  const errors: CsvQuickOrderError[] = [];

  lines.forEach((rawLine, index) => {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      return;
    }

    const lineNumber = index + 1;
    const parts = trimmed.split(',').map((part) => part.trim());
    const firstCol = parts[0] ?? '';
    const secondCol = parts[1] ?? '';

    if (
      index === 0 &&
      firstCol.toLowerCase() === 'sku' &&
      (secondCol.toLowerCase() === 'qty' || secondCol.toLowerCase() === 'quantity')
    ) {
      return;
    }

    if (parts.length < 2 || !firstCol) {
      errors.push({
        lineNumber,
        raw: trimmed,
        message: 'Expected format: SKU,QTY',
      });
      return;
    }

    const qty = Number(secondCol);
    if (!Number.isInteger(qty) || qty <= 0) {
      errors.push({
        lineNumber,
        raw: trimmed,
        message: `Invalid quantity "${secondCol}". Must be a positive integer.`,
      });
      return;
    }

    const normalizedSku = firstCol.toUpperCase();
    aggregated.set(normalizedSku, (aggregated.get(normalizedSku) ?? 0) + qty);
  });

  const entries: CsvQuickOrderEntry[] = Array.from(aggregated.entries()).map(
    ([sku, quantity]) => ({ sku, quantity })
  );

  return { entries, errors };
}
