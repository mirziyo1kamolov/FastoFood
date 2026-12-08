import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { defaultProducts, type Product } from "@/data/products";

export type CartItem = { id: string; name: string; price: number; image: string; qty: number };

export type OrderStatus = "new" | "cooking" | "delivering" | "delivered" | "canceled";

export type Order = {
  id: string;
  number: string;
  createdAt: string;
  customer: { name: string; phone: string; address: string; note: string };
  mode: "delivery" | "pickup";
  payment: "cash" | "card";
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
};

export const orderStatusMeta: Record<OrderStatus, { label: string; className: string }> = {
  new: { label: "🟡 Yangi", className: "bg-warning/20 text-warning-foreground" },
  cooking: { label: "🔵 Tayyorlanmoqda", className: "bg-info/15 text-info" },
  delivering: { label: "🟠 Yetkazilmoqda", className: "bg-accent/30 text-accent-foreground" },
  delivered: { label: "🟢 Yetkazildi", className: "bg-success/15 text-success" },
  canceled: { label: "🔴 Bekor qilindi", className: "bg-destructive/15 text-destructive" },
};

export type Profile = { name: string; phone: string; address: string };

type ShopState = {
  products: Product[];
  cart: CartItem[];
  favorites: string[];
  orders: Order[];
  profile: Profile;
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  addToCart: (p: Product, qty?: number) => void;
  addCustomToCart: (item: Omit<CartItem, "qty">, qty?: number) => void;
  updateQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  placeOrder: (data: {
    customer: Order["customer"];
    mode: Order["mode"];
    payment: Order["payment"];
    deliveryFee: number;
  }) => Order;
  setOrderStatus: (id: string, status: OrderStatus) => void;
  saveProduct: (p: Product) => void;
  deleteProduct: (id: string) => void;
  setProfile: (p: Profile) => void;
  subtotal: number;
  cartCount: number;
};

const ShopContext = createContext<ShopState | null>(null);

const KEY = "fasto-food-state-v1";

type Persisted = {
  products: Product[];
  cart: CartItem[];
  favorites: string[];
  orders: Order[];
  profile: Profile;
};

const seedOrders: Order[] = [
  {
    id: "seed-1024",
    number: "#FASTO-1024",
    createdAt: new Date().toISOString(),
    customer: { name: "Mirfayz", phone: "+998 90 123 45 67", address: "Toshkent, Chilonzor 12", note: "" },
    mode: "delivery",
    payment: "cash",
    items: [],
    subtotal: 68000,
    deliveryFee: 10000,
    total: 78000,
    status: "delivering",
  },
  {
    id: "seed-1018",
    number: "#FASTO-1018",
    createdAt: new Date(Date.now() - 864e5).toISOString(),
    customer: { name: "Mirfayz", phone: "+998 90 123 45 67", address: "Toshkent, Chilonzor 12", note: "" },
    mode: "pickup",
    payment: "card",
    items: [],
    subtotal: 49000,
    deliveryFee: 0,
    total: 49000,
    status: "delivered",
  },
];

const initial: Persisted = {
  products: defaultProducts,
  cart: [],
  favorites: [],
  orders: seedOrders,
  profile: { name: "Mirfayz Kamolov", phone: "+998 90 123 45 67", address: "Toshkent, Chilonzor 12" },
};

export function ShopProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<Persisted>(initial);
  const [hydrated, setHydrated] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<Persisted>;
        setState((prev) => ({ ...prev, ...parsed }));
      }
    } catch {
      /* ignore corrupted storage */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* storage full or unavailable */
    }
  }, [state, hydrated]);

  const addCustomToCart = useCallback((item: Omit<CartItem, "qty">, qty = 1) => {
    setState((prev) => {
      const found = prev.cart.find((c) => c.id === item.id);
      const cart = found
        ? prev.cart.map((c) => (c.id === item.id ? { ...c, qty: c.qty + qty } : c))
        : [...prev.cart, { ...item, qty }];
      return { ...prev, cart };
    });
  }, []);

  const value = useMemo<ShopState>(() => {
    const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    return {
      ...state,
      cartOpen,
      setCartOpen,
      subtotal,
      cartCount: state.cart.reduce((s, i) => s + i.qty, 0),
      addToCart: (p, qty = 1) =>
        addCustomToCart({ id: p.id, name: p.name, price: p.price, image: p.image }, qty),
      addCustomToCart,
      updateQty: (id, qty) =>
        setState((prev) => ({
          ...prev,
          cart:
            qty <= 0
              ? prev.cart.filter((c) => c.id !== id)
              : prev.cart.map((c) => (c.id === id ? { ...c, qty } : c)),
        })),
      removeFromCart: (id) =>
        setState((prev) => ({ ...prev, cart: prev.cart.filter((c) => c.id !== id) })),
      clearCart: () => setState((prev) => ({ ...prev, cart: [] })),
      toggleFavorite: (id) =>
        setState((prev) => ({
          ...prev,
          favorites: prev.favorites.includes(id)
            ? prev.favorites.filter((f) => f !== id)
            : [...prev.favorites, id],
        })),
      isFavorite: (id) => state.favorites.includes(id),
      placeOrder: ({ customer, mode, payment, deliveryFee }) => {
        const subtotalNow = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
        const num = 1024 + state.orders.filter((o) => !o.id.startsWith("seed")).length + 1;
        const order: Order = {
          id: `${Date.now()}`,
          number: `#FASTO-${num}`,
          createdAt: new Date().toISOString(),
          customer,
          mode,
          payment,
          items: state.cart,
          subtotal: subtotalNow,
          deliveryFee,
          total: subtotalNow + deliveryFee,
          status: "new",
        };
        setState((prev) => ({
          ...prev,
          orders: [order, ...prev.orders],
          cart: [],
          profile: {
            name: customer.name || prev.profile.name,
            phone: customer.phone || prev.profile.phone,
            address: customer.address || prev.profile.address,
          },
        }));
        return order;
      },
      setOrderStatus: (id, status) =>
        setState((prev) => ({
          ...prev,
          orders: prev.orders.map((o) => (o.id === id ? { ...o, status } : o)),
        })),
      saveProduct: (p) =>
        setState((prev) => ({
          ...prev,
          products: prev.products.some((x) => x.id === p.id)
            ? prev.products.map((x) => (x.id === p.id ? p : x))
            : [p, ...prev.products],
        })),
      deleteProduct: (id) =>
        setState((prev) => ({ ...prev, products: prev.products.filter((p) => p.id !== id) })),
      setProfile: (p) => setState((prev) => ({ ...prev, profile: p })),
    };
  }, [state, cartOpen, addCustomToCart]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside ShopProvider");
  return ctx;
}
