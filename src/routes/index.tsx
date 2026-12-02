import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Search, ShoppingBag, MapPin, Mail, Phone, ChevronRight, Facebook, Instagram, Youtube, Pause, Play } from "lucide-react";
import { categories, products, formatPrice, type Category } from "@/lib/catalog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VENORA — Оригинал спорт пүүз, хувцас" },
      { name: "description", content: "Venora — оригинал спорт пүүз, хувцас, туслах хэрэгсэл нэг дороос." },
      { property: "og:title", content: "VENORA — Оригинал спорт пүүз, хувцас" },
      { property: "og:description", content: "Оригинал спорт пүүз, хувцас, туслах хэрэгсэл нэг дороос." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Logo({ big = false }: { big?: boolean }) {
  return (
    <span className={`font-display font-black tracking-[0.25em] ${big ? "text-5xl" : "text-2xl"}`}>
      VENORA
    </span>
  );
}

const brands = ["FLIGHT", "SPRINT", "SHADOW", "COURT", "STRIKER", "ACE", "URBAN", "QUEEN"].map((name, i) => ({ name, image: `/images/brand${i + 1}.jpg` }));

function BrandMarquee() {
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  return (
    <div className="relative">
      <div className="overflow-hidden">
        <div className="marquee flex w-max gap-4" style={{ animationPlayState: playing ? "running" : "paused" }}>
          {[...brands, ...brands].map((b, i) => (
            <div key={i} aria-hidden={i >= brands.length} className="relative h-96 w-72 shrink-0 overflow-hidden rounded-lg">
              <img src={b.image} alt={i < brands.length ? b.name : ""} loading="lazy" className="size-full object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent" />
              <span className="absolute inset-x-0 bottom-6 text-center font-display text-2xl font-black italic tracking-wider text-white">{b.name}</span>
            </div>
          ))}
        </div>
      </div>
      <button type="button" onClick={() => setPlaying((p) => !p)} className="mt-4 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium">
        {playing ? <><Pause className="size-4" /> Зогсоох</> : <><Play className="size-4" /> Гүйлгэх</>}
      </button>
    </div>
  );
}

function Index() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const [cart, setCart] = useState(0);
  const [query, setQuery] = useState("");
  const shown = products.filter(
    (p) => (filter === "all" || p.category === filter) && p.name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 bg-foreground text-background">
        <div className="mx-auto flex max-w-7xl items-center gap-6 px-6 py-4">
          <Logo />
          <div className="flex flex-1 items-center rounded-md bg-background p-1">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Хайх"
              aria-label="Хайх"
              className="min-w-0 flex-1 bg-transparent px-3 text-foreground outline-hidden"
            />
            <button aria-label="Хайх товч" className="rounded bg-foreground p-2 text-background">
              <Search className="size-4" />
            </button>
          </div>
          <nav className="hidden items-center gap-6 font-bold md:flex">
            <a href="#products" className="rounded-full border-2 border-background px-5 py-1.5 tracking-widest">ШИНЭ</a>
            <a href="#categories">АНГИЛАЛ</a>
            <a href="#contact">БИДНИЙ ТУХАЙ</a>
          </nav>
          <button aria-label="Сагс" className="relative">
            <ShoppingBag className="size-7" />
            <span className="absolute -right-2 -top-2 grid size-5 place-items-center rounded-full bg-destructive text-xs font-bold text-white">
              {cart}
            </span>
          </button>
        </div>
      </header>

      <section className="relative h-[80vh] min-h-[520px] overflow-hidden">
        <img src="/images/hero.jpg" alt="Venora дэлгүүр" fetchPriority="high" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-r from-black/85 via-black/50 to-transparent" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-6 text-white">
          <p className="mb-6 text-sm font-bold tracking-[0.5em]">V E N O R A</p>
          <h1 className="font-display text-6xl font-black leading-[0.9] md:text-8xl">
            MOVE<br />BEYOND
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/90">
            Дэлхийн шилдэг спортын брэндийн оригинал пүүз, хувцас, туслах хэрэгсэл нэг дороос.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#products" className="rounded-md bg-white px-8 py-4 font-bold text-black">Дэлгүүр хэсэх</a>
            <a href="#contact" className="rounded-md border border-white px-8 py-4 font-bold">Манай хаяг</a>
          </div>
        </div>
      </section>

      <section id="categories" className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-20 md:grid-cols-5">
        {categories.map((c) => (
          <button key={c.id} onClick={() => { setFilter(c.id); document.getElementById("products")?.scrollIntoView({ behavior: "smooth" }); }} className="group text-center">
            <img src={c.image} alt={c.label} loading="lazy" className="aspect-square w-full object-contain transition-transform group-hover:scale-105" />
            <p className="mt-4 font-bold">{c.label}</p>
          </button>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <h2 className="mb-8 text-3xl font-bold">Топ брэндүүд</h2>
        <BrandMarquee />
      </section>

      <section className="bg-foreground py-20 text-center text-background">
        <Logo big />
        <p className="mx-auto mt-8 max-w-2xl px-6 text-xl text-background/70">
          <b className="text-background">Venora</b> — Монгол дахь оригинал спорт барааны итгэлтэй дэлгүүр
        </p>
        <div className="mx-auto my-8 h-0.5 w-16 bg-background" />
        <p className="font-bold tracking-[0.4em]">MOVE BEYOND</p>
      </section>

      <section id="products" className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="mb-6 text-3xl font-bold">Санал болгох</h2>
        <div className="mb-10 flex flex-wrap gap-3">
          {[{ id: "all" as const, label: "Бүгд" }, ...categories].map((c) => (
            <button
              key={c.id}
              onClick={() => setFilter(c.id)}
              className={`rounded-full border px-6 py-2.5 font-medium ${filter === c.id ? "border-foreground bg-foreground text-background" : "border-border"}`}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-4">
          {shown.map((p) => (
            <div key={p.name} className="group">
              <div className="relative">
                <img src={p.image} alt={p.name} loading="lazy" className="aspect-square w-full object-contain" />
                {p.category === "sale" && <span className="absolute left-2 top-2 rounded-full bg-destructive px-3 py-1 text-xs font-bold text-white">SALE</span>}
              </div>
              <p className="mt-3 min-h-12">{p.name}</p>
              <div className="mt-1 flex items-center justify-between">
                <p className="text-xl font-bold">{formatPrice(p.price)}</p>
                <button onClick={() => setCart((n) => n + 1)} className="rounded-md bg-foreground px-3 py-1.5 text-sm font-bold text-background">Сагслах</button>
              </div>
            </div>
          ))}
          {shown.length === 0 && <p className="text-muted-foreground">Бараа олдсонгүй.</p>}
        </div>
        <div className="mt-14 text-center">
          <button onClick={() => { setFilter("all"); setQuery(""); }} className="inline-flex items-center gap-2 rounded-md bg-foreground px-16 py-4 font-bold text-background">
            Бүгдийг харах <ChevronRight className="size-4" />
          </button>
        </div>
      </section>

      <footer id="contact" className="bg-foreground text-background">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3">
          <Logo big />
          <ul className="space-y-3 text-background/70">
            <li>Байгууллагын тухай</li><li>Хаяг</li><li>Хүргэлт</li><li>Үйлчилгээний нөхцөл</li><li>Түгээмэл асуулт & хариулт</li>
          </ul>
          <div className="space-y-4 font-bold">
            <p className="flex items-center gap-3"><MapPin className="size-5" /> Улаанбаатар хот</p>
            <p className="flex items-center gap-3"><Mail className="size-5" /> info@venora.mn</p>
            <p className="flex items-center gap-3"><Phone className="size-5" /> 0000 0000</p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Youtube].map((I, i) => (
                <span key={i} className="grid size-12 place-items-center rounded-full border border-background"><I className="size-5" /></span>
              ))}
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-7xl border-t border-background/20 px-6 py-6 text-background/60">© 2026 VENORA.MN</div>
      </footer>
    </div>
  );
}
