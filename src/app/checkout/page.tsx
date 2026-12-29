import { CheckoutView } from '@/components/cart/checkout-view';
import { getRepositories } from '@/repositories';

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const initialMode = sp.mode === 'quote' ? 'quote' : 'order';
  const repos = getRepositories();
  const products = await repos.catalog.listProducts();
  const khaltiLive = Boolean(process.env.KHALTI_SECRET_KEY);

  return (
    <div className="brutal-container py-10 space-y-6">
      <div className="border-b-2 border-foreground pb-4">
        <p className="text-[11px] uppercase text-muted-foreground">Home / Checkout</p>
        <h1 className="font-display font-bold uppercase text-4xl md:text-5xl">
          {initialMode === 'quote' ? 'Submit Formal RFQ' : 'PO Checkout'}
        </h1>
      </div>
      <CheckoutView products={products} initialMode={initialMode} khaltiLive={khaltiLive} />
    </div>
  );
}
