import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  ChevronDown,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  Youtube,
} from "lucide-react";
import { categories } from "@/lib/catalog";
import { CartDrawer } from "./CartDrawer";
import { useShop } from "./ShopProvider";

export function Logo({ big = false }: { big?: boolean }) {
  return (
    <span className={`font-display font-black tracking-[0.25em] ${big ? "text-4xl md:text-5xl" : "text-2xl"}`}>
      VELORA
    </span>
  );
}

function Header() {
  const navigate = useNavigate();
  const { cartCount, setCartOpen, query, setQuery, setFilter, setApparelFilter } = useShop();
  const [menuOpen, setMenuOpen] = useState(false);

  const goToProducts = () => {
    void navigate({ to: "/" }).then(() => {
      window.setTimeout(() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" }), 50);
    });
    setMenuOpen(false);
  };

  const submitSearch = (event: FormEvent) => {
    event.preventDefault();
    setFilter("all");
    setApparelFilter("all");
    goToProducts();
  };

  return (
    <header className="sticky top-0 z-50 bg-foreground text-background">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-4 md:flex-nowrap md:gap-6 md:px-6">
        <Link to="/" aria-label="VELORA нүүр хуудас" onClick={() => setMenuOpen(false)}>
          <Logo />
        </Link>
        <form onSubmit={submitSearch} className="order-last flex w-full items-center rounded-md bg-background p-1 md:order-none md:flex-1">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Хайх"
            aria-label="Бараа хайх"
            className="min-w-0 flex-1 bg-transparent px-3 py-2 text-foreground outline-hidden"
          />
          <button type="submit" aria-label="Хайх товч" className="rounded bg-foreground p-2.5 text-background">
            <Search className="size-4" />
          </button>
        </form>
        <nav className="hidden items-center gap-5 text-sm font-bold lg:flex">
          <button type="button" onClick={goToProducts} className="rounded-full border-2 border-background px-5 py-1.5 tracking-widest">
            ШИНЭ
          </button>
          <details className="relative">
            <summary className="flex cursor-pointer list-none items-center gap-1 [&::-webkit-details-marker]:hidden">
              АНГИЛАЛ <ChevronDown className="size-4" />
            </summary>
            <div className="absolute right-0 top-full mt-4 w-64 rounded-xl bg-background p-2 text-foreground shadow-xl">
              {categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => {
                    setFilter(category.id);
                    setApparelFilter("all");
                    goToProducts();
                  }}
                  className="block w-full rounded-md px-4 py-3 text-left hover:bg-secondary"
                >
                  {category.label}
                </button>
              ))}
            </div>
          </details>
          <details className="relative">
            <summary className="flex cursor-pointer list-none items-center gap-1 [&::-webkit-details-marker]:hidden">
              БИДНИЙ ТУХАЙ <ChevronDown className="size-4" />
            </summary>
            <div className="absolute right-0 top-full mt-4 w-56 rounded-xl bg-background p-2 text-foreground shadow-xl">
              <Link
                to="/about"
                onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")}
                className="block rounded-md px-4 py-3 hover:bg-secondary"
              >
                Байгууллагын тухай
              </Link>
              <Link
                to="/location"
                onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")}
                className="block rounded-md bg-secondary px-4 py-3 font-semibold hover:bg-accent"
              >
                Хаяг
              </Link>
            </div>
          </details>
        </nav>
        <button type="button" aria-label="Сагс нээх" onClick={() => setCartOpen(true)} className="relative ml-auto rounded-md p-1">
          <ShoppingBag className="size-7" />
          <span className="absolute -right-2 -top-2 grid size-5 place-items-center rounded-full bg-destructive text-xs font-bold text-destructive-foreground">
            {cartCount}
          </span>
        </button>
        <button
          type="button"
          aria-label="Цэс нээх"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="rounded-md p-1 lg:hidden"
        >
          <Menu className="size-7" />
        </button>
      </div>
      {menuOpen && (
        <nav className="grid gap-1 border-t border-background/20 px-4 py-4 text-sm font-bold lg:hidden">
          <button type="button" onClick={goToProducts} className="rounded-md px-3 py-3 text-left hover:bg-background/10">
            ШИНЭ БАРАА
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => {
                setFilter(category.id);
                setApparelFilter("all");
                goToProducts();
              }}
              className="rounded-md px-3 py-3 text-left hover:bg-background/10"
            >
              {category.label}
            </button>
          ))}
          <Link to="/about" onClick={() => setMenuOpen(false)} className="rounded-md px-3 py-3 hover:bg-background/10">
            Байгууллагын тухай
          </Link>
          <Link to="/location" onClick={() => setMenuOpen(false)} className="rounded-md px-3 py-3 hover:bg-background/10">
            Хаяг, салбарууд
          </Link>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3">
        <div>
          <Logo big />
          <p className="mt-5 text-sm font-bold tracking-[0.35em] text-background/70">MOVE BEYOND</p>
        </div>
        <ul className="space-y-3 text-background/70">
          <li><Link to="/about" className="hover:text-background">Байгууллагын тухай</Link></li>
          <li><Link to="/location" className="hover:text-background">Хаяг, салбарууд</Link></li>
          <li><Link to="/checkout" className="hover:text-background">Хүргэлт ба захиалга</Link></li>
          <li>Үйлчилгээний нөхцөл</li>
          <li>Түгээмэл асуулт &amp; хариулт</li>
        </ul>
        <div className="space-y-4 font-bold">
          <Link to="/location" className="flex items-center gap-3"><MapPin className="size-5" /> Time Center · Саруул Центр · M Bank Arena</Link>
          <a href="mailto:ganzorigbaaska348@gmail.com" className="flex items-center gap-3 hover:underline break-all">
            <Mail className="size-5 shrink-0" /> ganzorigbaaska348@gmail.com
          </a>
          <a href="tel:95266213" className="flex items-center gap-3 hover:underline">
            <Phone className="size-5 shrink-0" /> 9526 6213
          </a>
          <div className="flex gap-3 pt-2">
            {[Facebook, Instagram, Youtube].map((Icon, index) => (
              <span key={index} className="grid size-11 place-items-center rounded-full border border-background/60">
                <Icon className="size-5" />
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl border-t border-background/20 px-6 py-6 text-background/60">© 2026 VELORA</div>
    </footer>
  );
}

export function StoreLayout({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>{children}</main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
