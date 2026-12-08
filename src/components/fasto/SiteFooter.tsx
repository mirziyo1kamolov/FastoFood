import { Link } from "@tanstack/react-router";
import { Clock, Instagram, MapPin, Phone, Send } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-3xl tracking-wider">
            FASTO<span className="text-primary"> FOOD</span>
          </p>
          <p className="mt-2 text-sm text-ink-foreground/70">
            Mazali tanlov. Tez yetkazib berish.
          </p>
        </div>

        <div>
          <h2 className="text-lg tracking-wide">Sahifalar</h2>
          <ul className="mt-3 space-y-2 text-sm text-ink-foreground/70">
            {[
              { to: "/menyu", label: "Menyu" },
              { to: "/aksiyalar", label: "Aksiyalar" },
              { to: "/sevimlilar", label: "Sevimlilar" },
              { to: "/profil", label: "Profil" },
              { to: "/admin", label: "Admin panel" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-lg tracking-wide">Kontakt</h2>
          <ul className="mt-3 space-y-2 text-sm text-ink-foreground/70">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary" />
              <a href="tel:+998901234567" className="hover:text-primary">
                +998 90 123 45 67
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" /> Toshkent, Chilonzor 12
            </li>
            <li className="flex items-center gap-2">
              <Send className="h-4 w-4 text-primary" />
              <a href="https://t.me/fastofood" className="hover:text-primary">
                @fastofood
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Instagram className="h-4 w-4 text-primary" />
              <a href="https://instagram.com/fastofood" className="hover:text-primary">
                @fastofood
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg tracking-wide">Ish vaqti</h2>
          <p className="mt-3 flex items-center gap-2 text-sm text-ink-foreground/70">
            <Clock className="h-4 w-4 text-primary" /> Har kuni: 09:00 — 23:00
          </p>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10 py-5 text-center text-xs text-ink-foreground/60">
        © {new Date().getFullYear()} FASTO FOOD. Barcha huquqlar himoyalangan.
      </div>
    </footer>
  );
}
