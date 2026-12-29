'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const supabaseReady = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!supabaseReady) {
      router.push('/account');
      return;
    }

    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError) {
        setError(signInError.message);
        return;
      }

      router.push('/account');
      router.refresh();
    } catch {
      setError('Unable to sign in right now. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="brutal-container py-14 max-w-lg space-y-6">
      <div className="space-y-2">
        <Badge variant="accent">VERIFIED PARTNERS</Badge>
        <h1 className="font-display font-bold uppercase text-4xl">Trade Partner Sign In</h1>
        <p className="text-xs text-muted-foreground">
          {supabaseReady
            ? 'Sign in with your approved business credentials to unlock 6-tier wholesale rates and bulk ordering.'
            : 'Running in local preview mode — submitting opens the sample partner portal.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="border-2 border-foreground p-6 space-y-4">
        <div>
          <label className="block font-display text-xs uppercase tracking-[0.14em] mb-1">
            Business Email
          </label>
          <Input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="buying@yourstore.com"
          />
        </div>
        <div>
          <label className="block font-display text-xs uppercase tracking-[0.14em] mb-1">
            Password
          </label>
          <Input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </div>

        {error && (
          <p className="border-2 border-foreground bg-danger text-white p-3 text-xs font-bold">
            {error}
          </p>
        )}

        <Button type="submit" variant="primary" size="lg" className="w-full" disabled={loading}>
          {loading ? 'Signing In...' : 'Sign In to Portal'}
        </Button>

        <p className="text-xs text-center text-muted-foreground pt-2">
          Need a wholesale account?{' '}
          <Link href="/register" className="underline font-bold text-foreground">
            Apply Here
          </Link>
        </p>
      </form>
    </div>
  );
}
