'use client';

import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { companyRegistrationSchema } from '@/domain/validation';

export default function RegisterPage() {
  const [form, setForm] = useState({
    legalName: '',
    tradeName: '',
    taxId: '',
    contactName: '',
    email: '',
    phone: '',
    city: '',
    addressLine: '',
    password: '',
  });
  const [errors, setErrors] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = companyRegistrationSchema.safeParse({
      ...form,
      tradeName: form.tradeName || undefined,
    });
    if (!parsed.success) {
      setErrors(parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`));
      return;
    }
    setErrors([]);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="brutal-container py-14 max-w-xl">
        <div className="border-2 border-foreground bg-accent p-8 space-y-4">
          <div className="flex items-center gap-2 font-display font-bold text-3xl uppercase">
            <CheckCircle2 className="w-7 h-7" />
            Application Validated
          </div>
          <p className="text-sm">
            Your business details for <strong>{form.legalName}</strong> ({form.taxId}) passed
            schema validation. When wired to Supabase Auth, this submits into{' '}
            <code>public.companies</code> with status <code>pending</code> for admin approval.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="brutal-container py-12 max-w-2xl space-y-6">
      <div className="space-y-2">
        <Badge variant="accent">ONBOARDING</Badge>
        <h1 className="font-display font-bold uppercase text-4xl md:text-5xl">
          Apply For Wholesale Account
        </h1>
        <p className="text-xs text-muted-foreground">
          Provide your registered business details and PAN/VAT ID. Approved buyers unlock full
          volume tiers, RFQ quoting, and Net-30 terms.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="border-2 border-foreground p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-display text-xs uppercase tracking-[0.14em] mb-1">
              Legal Business Name *
            </label>
            <Input
              required
              value={form.legalName}
              onChange={(e) => setForm({ ...form, legalName: e.target.value })}
              placeholder="Everest Sports Apparel Pvt. Ltd."
            />
          </div>
          <div>
            <label className="block font-display text-xs uppercase tracking-[0.14em] mb-1">
              PAN / VAT / Tax ID *
            </label>
            <Input
              required
              value={form.taxId}
              onChange={(e) => setForm({ ...form, taxId: e.target.value })}
              placeholder="PAN-609841223"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-display text-xs uppercase tracking-[0.14em] mb-1">
              Primary Contact *
            </label>
            <Input
              required
              value={form.contactName}
              onChange={(e) => setForm({ ...form, contactName: e.target.value })}
              placeholder="Full Name"
            />
          </div>
          <div>
            <label className="block font-display text-xs uppercase tracking-[0.14em] mb-1">
              Phone / WhatsApp *
            </label>
            <Input
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+977-98XXXXXXXX"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-display text-xs uppercase tracking-[0.14em] mb-1">
              Business Email *
            </label>
            <Input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="buying@store.com"
            />
          </div>
          <div>
            <label className="block font-display text-xs uppercase tracking-[0.14em] mb-1">
              City *
            </label>
            <Input
              required
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              placeholder="Kathmandu"
            />
          </div>
        </div>

        <div>
          <label className="block font-display text-xs uppercase tracking-[0.14em] mb-1">
            Warehouse / Store Address *
          </label>
          <Input
            required
            value={form.addressLine}
            onChange={(e) => setForm({ ...form, addressLine: e.target.value })}
            placeholder="Street, Ward, Building"
          />
        </div>

        <div>
          <label className="block font-display text-xs uppercase tracking-[0.14em] mb-1">
            Account Password *
          </label>
          <Input
            type="password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="Minimum 8 characters"
          />
        </div>

        {errors.length > 0 && (
          <div className="border-2 border-foreground bg-danger text-white p-3 text-xs space-y-1">
            {errors.map((err) => (
              <p key={err}>{err}</p>
            ))}
          </div>
        )}

        <Button type="submit" variant="primary" size="lg" className="w-full">
          Submit Wholesale Application
        </Button>
      </form>
    </div>
  );
}
