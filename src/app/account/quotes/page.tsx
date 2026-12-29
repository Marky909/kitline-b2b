import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { formatCurrency, formatShortDate } from '@/lib/format';
import { getRepositories } from '@/repositories';

export default async function AccountQuotesPage() {
  const repos = getRepositories();
  const quotes = await repos.quotes.listQuotes();

  return (
    <div className="brutal-container py-10 space-y-6">
      <div className="border-b-2 border-foreground pb-4 flex flex-wrap justify-between items-end gap-4">
        <div>
          <p className="text-[11px] uppercase text-muted-foreground">Portal / Quotes (RFQ)</p>
          <h1 className="font-display font-bold uppercase text-4xl">Request For Quotes</h1>
        </div>
        <Link href="/account" className="text-xs font-bold underline">
          ← Back to Portal
        </Link>
      </div>

      <div className="space-y-4">
        {quotes.map((quote) => (
          <div key={quote.id} className="border-2 border-foreground p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-display font-bold text-2xl tabular-nums">{quote.quoteNumber}</p>
                <p className="text-xs text-muted-foreground">
                  Submitted {formatShortDate(quote.createdAt)} • Valid until{' '}
                  {quote.validUntil ?? 'TBD'}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={quote.status === 'quoted' ? 'accent' : 'outline'}>
                  {quote.status}
                </Badge>
                <span className="font-display font-bold text-xl tabular-nums">
                  {formatCurrency(quote.totalNpr)}
                </span>
              </div>
            </div>
            {quote.buyerNotes && (
              <p className="text-xs bg-muted border-l-4 border-foreground pl-3 py-2">
                <strong>Buyer Note:</strong> {quote.buyerNotes}
              </p>
            )}
            {quote.adminNotes && (
              <p className="text-xs bg-accent/30 border-l-4 border-foreground pl-3 py-2">
                <strong>Sales Desk Note:</strong> {quote.adminNotes}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
