import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { formatSom } from "@/lib/format";
import { comboImage, type Promo } from "@/data/products";
import { useShop } from "@/store/shop";

export function PromoCard({ promo }: { promo: Promo }) {
  const { addCustomToCart } = useShop();

  return (
    <article className="group overflow-hidden rounded-3xl bg-ink text-ink-foreground shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-hover">
      <div className="relative">
        <img
          src={comboImage}
          alt={promo.title}
          loading="lazy"
          width={1024}
          height={768}
          className="aspect-16/10 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-sm font-bold text-accent-foreground">
          {promo.badge}
        </span>
      </div>
      <div className="space-y-2 p-5">
        <h3 className="text-2xl tracking-wide">🔥 {promo.title}</h3>
        <p className="text-sm text-ink-foreground/70">{promo.items}</p>
        <div className="flex items-center gap-3 pt-1">
          <span className="font-display text-2xl text-accent">{formatSom(promo.price)}</span>
          <span className="text-sm text-ink-foreground/50 line-through">
            {formatSom(promo.oldPrice)}
          </span>
        </div>
        <Button
          variant="hero"
          className="mt-3 w-full rounded-full"
          onClick={() => {
            addCustomToCart({
              id: `promo-${promo.id}`,
              name: promo.title,
              price: promo.price,
              image: comboImage,
            });
            toast.success(`${promo.title} savatga qo'shildi`);
          }}
        >
          Savatga qo'shish
        </Button>
      </div>
    </article>
  );
}
