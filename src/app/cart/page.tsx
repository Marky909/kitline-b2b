import { CartView } from '@/components/cart/cart-view';
import { PaymentStepper } from '@/components/cart/payment-stepper';
import { getRepositories } from '@/repositories';

export default async function CartPage() {
  const repos = getRepositories();
  const products = await repos.catalog.listProducts();

  return (
    <div className="brutal-container py-8 sm:py-10 space-y-6">
      <div className="border-b-2 border-foreground pb-4">
        <p className="text-[11px] uppercase text-muted-foreground">Home / Order Cart</p>
        <h1 className="font-display font-bold uppercase text-3xl sm:text-4xl md:text-5xl">
          Bulk Order & RFQ Cart
        </h1>
      </div>
      <PaymentStepper currentStep={1} />
      <CartView products={products} />
    </div>
  );
}
