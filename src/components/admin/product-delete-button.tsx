'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Trash2 } from 'lucide-react';

export function ProductDeleteButton({
  productId,
  productTitle,
}: {
  productId: string;
  productTitle: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function handleRemove() {
    const confirmed = window.confirm(
      `Remove "${productTitle}"?\n\nIf it has never been ordered, it will be permanently deleted. If it appears on past orders/quotes, it will be hidden from the storefront.`
    );
    if (!confirmed) return;

    setBusy(true);
    try {
      const res = await fetch(`/api/admin/products/${productId}`, {
        method: 'DELETE',
      });
      const body = (await res.json()) as {
        ok: boolean;
        data?: { message?: string; archived?: boolean };
        error?: { message: string };
      };
      if (!res.ok || !body.ok) {
        window.alert(body.error?.message ?? 'Failed to remove jersey.');
        return;
      }
      if (body.data?.archived && body.data.message) {
        window.alert(body.data.message);
      }
      router.refresh();
    } catch {
      window.alert('Network error removing jersey.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      disabled={busy}
      onClick={handleRemove}
      aria-label={`Remove ${productTitle}`}
      className="inline-flex items-center gap-1 border-2 border-foreground px-2 py-1 font-display font-bold text-[10px] uppercase tracking-[0.1em] bg-background text-danger hover:bg-danger hover:text-white transition-colors whitespace-nowrap disabled:opacity-50"
    >
      <Trash2 className="w-3 h-3" />
      {busy ? '...' : 'Delete'}
    </button>
  );
}
