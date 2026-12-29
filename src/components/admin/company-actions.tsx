'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import type { CompanyStatus } from '@/domain/types';

export function AdminCompanyActions({
  companyId,
  currentStatus,
}: {
  companyId: string;
  currentStatus: CompanyStatus;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function updateStatus(nextStatus: CompanyStatus) {
    setBusy(true);
    try {
      const res = await fetch(`/api/admin/companies/${companyId}/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.ok) {
        router.refresh();
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex gap-2 justify-end">
      {currentStatus !== 'approved' && (
        <Button size="sm" variant="accent" disabled={busy} onClick={() => updateStatus('approved')}>
          Approve
        </Button>
      )}
      {currentStatus !== 'suspended' && (
        <Button size="sm" variant="danger" disabled={busy} onClick={() => updateStatus('suspended')}>
          Suspend
        </Button>
      )}
    </div>
  );
}
