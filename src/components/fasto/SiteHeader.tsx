import { Link } from "@tanstack/react-router";
import { Heart, Menu, ShoppingCart, User } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useShop } from "@/store/shop";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/", label: "Bosh sahifa" },
  { to: "/menyu", label: "Menyu" },
  { to: "/aksiyalar", label: "Aksiyalar" },
  { to: "/sevimlilar", label: "Sevimlilar" },
  { to: "/profil", label: "Profil" },
] as const;

export function SiteHeader() {
  const { cartCount, setCartOpen } = useShop();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary text-lg">
            🍔
          </span>
          <span className="font-display text-2xl leading-none tracking-wider">
            FASTO<span className="text-primary"> FOOD</span>
          </span>
        </Link>

        <nav className="ml-6 hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              activeProps={{ className: "bg-muted text-foreground" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Button asChild variant="ghost" size="icon" className="hidden rounded-full sm:inline-flex">
            <Link to="/sevimlilar" aria-label="Sevimlilar">
              <Heart className="h-5 w-5" />
            </Link>
          </Button>
          <Button asChild variant="ghost" size="icon" className="hidden rounded-full sm:inline-flex">
            <Link to="/profil" aria-label="Profil">
              <User className="h-5 w-5" />
            </Link>
          </Button>
          <Button
            onClick={() => setCartOpen(true)}
            className="relative rounded-full"
            aria-label="Savatni ochish"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">Savat</span>
            {cartCount > 0 && (
              <span
                key={cartCount}
                className="animate-pop absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-xs font-bold text-accent-foreground"
              >
                {cartCount}
              </span>
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full md:hidden"
            aria-label="Menyu"
            onClick={() => setOpen((v) => !v)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-border transition-all duration-300 md:hidden",
          open ? "max-h-72" : "max-h-0 border-transparent",
        )}
      >
        <nav className="flex flex-col p-2">
          {[...nav, { to: "/admin", label: "Admin panel" } as const].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
