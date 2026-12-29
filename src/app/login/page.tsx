import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function LoginPage() {
  return (
    <div className="brutal-container py-14 max-w-lg space-y-6">
      <div className="space-y-2">
        <Badge variant="accent">VERIFIED PARTNERS</Badge>
        <h1 className="font-display font-bold uppercase text-4xl">Trade Partner Sign In</h1>
        <p className="text-xs text-muted-foreground">
          In <code>DATA_ADAPTER=supabase</code> mode, sign-in uses Supabase SSR Auth cookies.
          In local preview (<code>memory</code> mode), portal pages render sample partner data.
        </p>
      </div>

      <form className="border-2 border-foreground p-6 space-y-4">
        <div>
          <label className="block font-display text-xs uppercase tracking-[0.14em] mb-1">
            Business Email
          </label>
          <Input type="email" required placeholder="buying@yourstore.com" />
        </div>
        <div>
          <label className="block font-display text-xs uppercase tracking-[0.14em] mb-1">
            Password
          </label>
          <Input type="password" required placeholder="••••••••" />
        </div>
        <Button type="submit" variant="primary" size="lg" className="w-full">
          Sign In to Portal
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
