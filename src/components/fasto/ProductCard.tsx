import { Heart, Plus, Star } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatSom } from "@/lib/format";
import { useShop } from "@/store/shop";
import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleFavorite, isFavorite } = useShop();
  const fav = isFavorite(product.id);

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-hover">
      <div className="relative aspect-4/3 overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={768}
          height={576}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <button
          type="button"
          aria-label={fav ? "Sevimlilardan olib tashlash" : "Sevimlilarga qo'shish"}
          aria-pressed={fav}
          onClick={() => {
            toggleFavorite(product.id);
            toast.success(fav ? "Sevimlilardan olib tashlandi" : "Sevimlilarga qo'shildi ❤️");
          }}
          className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-card/90 backdrop-blur transition-transform hover:scale-110"
        >
          <Heart
            className={cn(
              "h-5 w-5 transition-colors",
              fav ? "fill-primary text-primary" : "text-muted-foreground",
            )}
          />
        </button>
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-ink/85 px-2.5 py-1 text-xs font-semibold text-ink-foreground">
          <Star className="h-3.5 w-3.5 fill-accent text-accent" />
          {product.rating.toFixed(1)}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-lg leading-tight font-semibold">{product.name}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <span className="font-display text-xl tracking-wide">{formatSom(product.price)}</span>
          <Button
            size="sm"
            className="rounded-full"
            onClick={() => {
              addToCart(product);
              toast.success(`${product.name} savatga qo'shildi`);
            }}
          >
            <Plus className="h-4 w-4" /> Savatga
          </Button>
        </div>
      </div>
    </article>
  );
}
