import { Link } from "@tanstack/react-router";
import { Heart, Home, ShoppingCart, User, UtensilsCrossed } from "lucide-react";
import { useShop } from "@/store/shop";

const items = [
  { to: "/", label: "Bosh", icon: Home, exact: true },
  { to: "/menyu", label: "Menyu", icon: UtensilsCrossed, exact: false },
  { to: "/sevimlilar", label: "Sevimli", icon: Heart, exact: false },
  { to: "/profil", label: "Profil", icon: User, exact: false },
] as const;

export function BottomNav() {
  const { cartCount, setCartOpen } = useShop();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur-md md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-5 px-1 py-1.5">
        {items.slice(0, 2).map((item) => (
          <NavItem key={item.to} {...item} />
        ))}
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="relative flex flex-col items-center gap-0.5 rounded-xl py-1.5 text-xs text-muted-foreground"
          aria-label="Savat"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-primary text-primary-foreground">
            <ShoppingCart className="h-4 w-4" />
          </span>
          Savat
          {cartCount > 0 && (
            <span className="absolute right-3 top-0 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[10px] font-bold text-accent-foreground">
              {cartCount}
            </span>
          )}
        </button>
        {items.slice(2).map((item) => (
          <NavItem key={item.to} {...item} />
        ))}
      </div>
    </nav>
  );
}

function NavItem({
  to,
  label,
  icon: Icon,
  exact,
}: {
  to: string;
  label: string;
  icon: typeof Home;
  exact: boolean;
}) {
  return (
    <Link
      to={to}
      activeOptions={{ exact }}
      activeProps={{ className: "text-primary" }}
      className="flex flex-col items-center gap-1 rounded-xl py-2 text-xs text-muted-foreground transition-colors"
    >
      <Icon className="h-5 w-5" />
      {label}
    </Link>
  );
}
