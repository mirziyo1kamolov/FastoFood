import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { formatSom } from "@/lib/format";
import { useShop } from "@/store/shop";

const DELIVERY = 10000;

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, updateQty, removeFromCart, subtotal } = useShop();
  const delivery = cart.length ? DELIVERY : 0;

  return (
    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
      <SheetContent className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border p-5">
          <SheetTitle className="font-display text-2xl tracking-wide">
            🛒 Savat ({cart.length})
          </SheetTitle>
        </SheetHeader>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
            <ShoppingCart className="h-12 w-12 text-muted-foreground" />
            <p className="text-muted-foreground">Savatingiz hozircha bo'sh.</p>
            <Button asChild variant="secondary" className="rounded-full">
              <Link to="/menyu" onClick={() => setCartOpen(false)}>
                Menyuni ko'rish
              </Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 rounded-2xl border border-border bg-card p-3 shadow-card"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    width={80}
                    height={80}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold">{item.name}</p>
                      <button
                        type="button"
                        aria-label="O'chirish"
                        onClick={() => removeFromCart(item.id)}
                        className="text-muted-foreground transition-colors hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-sm text-muted-foreground">{formatSom(item.price)}</p>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center gap-1 rounded-full border border-border p-1">
                        <button
                          type="button"
                          aria-label="Kamaytirish"
                          onClick={() => updateQty(item.id, item.qty - 1)}
                          className="grid h-7 w-7 place-items-center rounded-full transition-colors hover:bg-muted"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm font-semibold">{item.qty}</span>
                        <button
                          type="button"
                          aria-label="Oshirish"
                          onClick={() => updateQty(item.id, item.qty + 1)}
                          className="grid h-7 w-7 place-items-center rounded-full transition-colors hover:bg-muted"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="font-semibold">{formatSom(item.price * item.qty)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2 border-t border-border p-5">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Oraliq summa</span>
                <span>{formatSom(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Yetkazib berish</span>
                <span>{formatSom(delivery)}</span>
              </div>
              <div className="flex justify-between text-lg font-semibold">
                <span>Jami</span>
                <span className="text-primary">{formatSom(subtotal + delivery)}</span>
              </div>
              <Button asChild size="lg" className="mt-2 w-full rounded-full">
                <Link to="/checkout" onClick={() => setCartOpen(false)}>
                  🛒 BUYURTMA BERISH
                </Link>
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
