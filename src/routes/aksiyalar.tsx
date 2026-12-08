import { createFileRoute } from "@tanstack/react-router";
import { PromoCard } from "@/components/fasto/PromoCard";
import { promos } from "@/data/products";

export const Route = createFileRoute("/aksiyalar")({
  head: () => ({
    meta: [
      { title: "Aksiyalar va kombolar — FASTO FOOD" },
      {
        name: "description",
        content: "FASTO FOOD combo takliflari: Big Burger Combo, Lavash Combo va Family Combo.",
      },
      { property: "og:title", content: "Aksiyalar va kombolar — FASTO FOOD" },
      { property: "og:description", content: "Chegirmali combo takliflarni savatga qo'shing." },
    ],
  }),
  component: PromosPage,
});

function PromosPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-4xl tracking-wide">🎁 Aksiyalar</h1>
      <p className="mt-2 text-muted-foreground">
        Eng foydali combo takliflar — kam narxda ko'proq mazza.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {promos.map((p) => (
          <PromoCard key={p.id} promo={p} />
        ))}
      </div>
    </div>
  );
}
