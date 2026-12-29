'use client';

import Link from 'next/link';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useCart } from '@/components/cart/cart-context';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export function CartDrawer() {
  const {
    items,
    totalUnits,
    isDrawerOpen,
    toastMessage,
    closeDrawer,
    dismissToast,
    updateQuantity,
    removeLine,
    clearCart,
  } = useCart();

  return (
    <>
      {/* Live Add-to-Cart Toast */}
      {toastMessage && !isDrawerOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 right-4 z-50 border-2 border-foreground bg-accent text-accent-foreground px-4 py-2.5 flex items-center gap-2 font-display font-bold text-xs uppercase tracking-[0.12em] no-print"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="ml-1 hover:opacity-70"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Backdrop + Slide-Over Drawer */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end no-print">
          <div
            className="fixed inset-0 bg-foreground/60"
            onClick={closeDrawer}
            aria-hidden="true"
          />

          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Cart"
            className="relative z-10 w-full max-w-md bg-background border-l-2 border-foreground flex flex-col h-full max-h-screen"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3.5 border-b-2 border-foreground bg-foreground text-background">
              <div className="flex items-center gap-2 font-display font-bold text-base uppercase tracking-[0.12em]">
                <ShoppingBag className="w-4 h-4 text-accent" />
                <span>Order Cart ({totalUnits} pcs)</span>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close cart drawer"
                className="p-1.5 border-2 border-background hover:bg-accent hover:text-accent-foreground hover:border-accent transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.length === 0 ? (
                <div className="border-2 border-foreground bg-muted p-8 text-center space-y-3 mt-4">
                  <p className="font-display font-bold text-2xl uppercase">Cart Is Empty</p>
                  <p className="text-xs text-muted-foreground">
                    Tap Quick Add on any jersey or open its Bulk Matrix to build a size run.
                  </p>
                  <Link href="/shop" onClick={closeDrawer} className="inline-block">
                    <Button variant="primary" size="md">
                      Browse Jerseys
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              ) : (
                items.map((line) => (
                  <div
                    key={line.variantId}
                    className="border-2 border-foreground p-3 bg-background space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-display font-bold text-sm uppercase truncate">
                          {line.title}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="accent">Size {line.size}</Badge>
                          <span className="text-[11px] text-muted-foreground tabular-nums">
                            {line.sku}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeLine(line.variantId)}
                        aria-label={`Remove ${line.sku}`}
                        className="p-1.5 border-2 border-foreground hover:bg-danger hover:text-white shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-foreground/15">
                      <span className="text-[11px] uppercase text-muted-foreground">Quantity</span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => updateQuantity(line.variantId, line.quantity - 5)}
                          aria-label={`Decrease ${line.sku} by 5`}
                          className="h-8 px-2 border-2 border-foreground text-[10px] font-bold hover:bg-accent"
                        >
                          -5
                        </button>
                        <button
                          type="button"
                          onClick={() => updateQuantity(line.variantId, line.quantity - 1)}
                          aria-label={`Decrease ${line.sku}`}
                          className="w-8 h-8 border-2 border-foreground flex items-center justify-center hover:bg-accent"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <input
                          type="number"
                          min={1}
                          value={line.quantity}
                          onChange={(e) =>
                            updateQuantity(
                              line.variantId,
                              Number.parseInt(e.target.value || '1', 10)
                            )
                          }
                          aria-label={`Quantity for ${line.sku}`}
                          className="w-12 h-8 border-2 border-foreground text-center text-xs font-bold tabular-nums rounded-none"
                        />
                        <button
                          type="button"
                          onClick={() => updateQuantity(line.variantId, line.quantity + 1)}
                          aria-label={`Increase ${line.sku}`}
                          className="w-8 h-8 border-2 border-foreground flex items-center justify-center hover:bg-accent"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => updateQuantity(line.variantId, line.quantity + 5)}
                          aria-label={`Increase ${line.sku} by 5`}
                          className="h-8 px-2 border-2 border-foreground text-[10px] font-bold hover:bg-accent"
                        >
                          +5
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t-2 border-foreground bg-muted p-4 space-y-2.5 pb-[max(1rem,env(safe-area-inset-bottom))]">
                <div className="flex items-center justify-between text-xs">
                  <span className="uppercase font-bold">Total Units Selected</span>
                  <span className="font-display font-bold text-xl tabular-nums">
                    {totalUnits} pcs
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground">
                  Live 6-tier pricing, MOQ check & 13% VAT compute on the Cart & Checkout page.
                </p>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <Link href="/cart" onClick={closeDrawer}>
                    <Button variant="secondary" size="md" className="w-full">
                      Full Cart
                    </Button>
                  </Link>
                  <Link href="/checkout" onClick={closeDrawer}>
                    <Button variant="primary" size="md" className="w-full">
                      Checkout
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
                <button
                  type="button"
                  onClick={clearCart}
                  className="w-full text-[11px] uppercase underline text-muted-foreground hover:text-danger pt-1"
                >
                  Clear Cart
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
