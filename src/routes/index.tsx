import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, Flame, ShieldCheck, Star, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/fasto/ProductCard";
import { PromoCard } from "@/components/fasto/PromoCard";
import { categories, categoryImages, promos, type CategoryId } from "@/data/products";
import { useShop } from "@/store/shop";
import heroBurger from "@/assets/hero-burger.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FASTO FOOD — Fast food yetkazib berish xizmati" },
      {
        name: "description",
        content:
          "Burger, lavash, hot-dog, snacks va ichimliklar. Onlayn buyurtma bering, 30 daqiqada yetkazib beramiz.",
      },
      { property: "og:title", content: "FASTO FOOD — Fast food yetkazib berish xizmati" },
      {
        property: "og:description",
        content: "Mazali tanlov. Tez yetkazib berish. Onlayn buyurtma bering.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const { products } = useShop();
  const popular = [...products].sort((a, b) => b.rating - a.rating).slice(0, 8);

  return (
    <div>
      {/* HERO */}
      <section className="bg-gradient-hero text-ink-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent/20 px-3 py-1 text-sm font-semibold text-accent">
              <Flame className="h-4 w-4" /> Har kuni yangi tayyorlanadi
            </span>
            <h1 className="mt-4 text-5xl leading-none tracking-wide sm:text-6xl lg:text-7xl">
              FASTO<span className="text-primary"> FOOD</span>
            </h1>
            <p className="mt-3 font-display text-2xl tracking-wide text-accent">
              Mazali tanlov. Tez yetkazib berish.
            </p>
            <p className="mt-4 max-w-md text-ink-foreground/75">
              Sevimli fast-foodlaringizni tanlang va bir necha daqiqada buyurtma bering.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="hero" className="rounded-full">
                <Link to="/menyu">🛒 Buyurtma berish</Link>
              </Button>
              <Button asChild size="lg" variant="outlineLight" className="rounded-full">
                <Link to="/menyu">📋 Menyuni ko'rish</Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-ink-foreground/75">
              <span className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-primary" /> 30 daqiqada yetkazamiz
              </span>
              <span className="flex items-center gap-2">
                <Star className="h-4 w-4 text-accent" /> 4.9 o'rtacha reyting
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" /> 100% yangi mahsulot
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-6 rounded-full bg-primary/40 blur-3xl" aria-hidden />
            <img
              src={heroBurger}
              alt="FASTO FOOD katta cheeseburger"
              width={1280}
              height={1280}
              className="relative mx-auto w-full max-w-md rounded-4xl object-cover shadow-hover"
            />
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <h2 className="text-3xl tracking-wide">Kategoriyalar</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categories
            .filter((c) => c.id !== "all")
            .map((c) => (
              <Link
                key={c.id}
                to="/menyu"
                search={{ category: c.id as CategoryId }}
                className="group overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-all hover:-translate-y-1 hover:shadow-hover"
              >
                <img
                  src={categoryImages[c.id as CategoryId]}
                  alt={c.label}
                  loading="lazy"
                  width={768}
                  height={576}
                  className="aspect-4/3 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <p className="p-3 text-center font-semibold">
                  {c.emoji} {c.label}
                </p>
              </Link>
            ))}
        </div>
      </section>

      {/* PROMOS */}
      <section className="mx-auto max-w-7xl px-4 py-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl tracking-wide">🎁 Aksiyalar</h2>
          <Link to="/aksiyalar" className="text-sm font-semibold text-primary hover:underline">
            Barchasi
          </Link>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {promos.map((p) => (
            <PromoCard key={p.id} promo={p} />
          ))}
        </div>
      </section>

      {/* POPULAR */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl tracking-wide">🔥 Mashhur mahsulotlar</h2>
          <Link to="/menyu" className="text-sm font-semibold text-primary hover:underline">
            To'liq menyu
          </Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {popular.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* INFO */}
      <section className="mx-auto max-w-7xl px-4 pb-4">
        <div className="grid gap-4 rounded-3xl bg-ink p-8 text-ink-foreground sm:grid-cols-3">
          {[
            { icon: Truck, title: "Tez yetkazib berish", text: "Shahar bo'ylab 30-45 daqiqa" },
            { icon: Clock, title: "Ish vaqti", text: "Har kuni 09:00 — 23:00" },
            { icon: ShieldCheck, title: "Sifat kafolati", text: "Yoqmasa — pulni qaytaramiz" },
          ].map((f) => (
            <div key={f.title} className="flex items-start gap-3">
              <f.icon className="mt-1 h-6 w-6 shrink-0 text-primary" />
              <div>
                <p className="font-semibold">{f.title}</p>
                <p className="text-sm text-ink-foreground/70">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
