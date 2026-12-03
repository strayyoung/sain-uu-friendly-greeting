import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronRight, Pause, Play } from "lucide-react";
import { apparelTypes, categories, products } from "@/lib/catalog";
import { Logo } from "@/components/store/StoreLayout";
import { ProductCard } from "@/components/store/ProductCard";
import { useShop } from "@/components/store/ShopProvider";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VELORA — Спорт пүүз, хувцас, туслах хэрэгсэл" },
      { name: "description", content: "VELORA спорт дэлгүүрээс пүүз, хувцас, үүргэвч, туслах хэрэгсэл сонгоод салбараасаа авах эсвэл хүргүүлээрэй." },
      { property: "og:title", content: "VELORA — Спорт пүүз, хувцас, туслах хэрэгсэл" },
      { property: "og:description", content: "Спортын бараагаа онлайнаар сонгож, салбараас авах эсвэл хүргэлтээр захиалаарай." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const brands = ["FLIGHT", "SPRINT", "SHADOW", "COURT", "STRIKER", "ACE", "URBAN", "QUEEN"].map((name, index) => ({
  name,
  image: `/images/brand${index + 1}.jpg`,
}));

function BrandMarquee() {
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  return (
    <div className="relative">
      <div className="overflow-hidden">
        <div className="marquee flex w-max gap-4" style={{ animationPlayState: playing ? "running" : "paused" }}>
          {[...brands, ...brands].map((brand, index) => (
            <div key={index} aria-hidden={index >= brands.length} className="relative h-96 w-72 shrink-0 overflow-hidden rounded-lg">
              <img src={brand.image} alt={index < brands.length ? brand.name : ""} loading="lazy" className="size-full object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-foreground/85 to-transparent" />
              <span className="absolute inset-x-0 bottom-6 text-center font-display text-2xl font-black italic tracking-wider text-background">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
      <button type="button" onClick={() => setPlaying((value) => !value)} className="mt-4 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium">
        {playing ? <><Pause className="size-4" /> Зогсоох</> : <><Play className="size-4" /> Гүйлгэх</>}
      </button>
    </div>
  );
}

function Index() {
  const { query, filter, apparelFilter, setFilter, setApparelFilter, setQuery } = useShop();
  const shown = products.filter(
    (product) =>
      (filter === "all" || product.category === filter) &&
      (filter !== "apparel" || apparelFilter === "all" || product.apparelType === apparelFilter) &&
      product.name.toLowerCase().includes(query.toLowerCase()),
  );

  const chooseCategory = (category: (typeof categories)[number]["id"]) => {
    setFilter(category);
    setApparelFilter("all");
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section className="relative h-[80vh] min-h-[520px] overflow-hidden">
        <img src="/images/hero.jpg" alt="VELORA спорт дэлгүүр" fetchPriority="high" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-r from-foreground/90 via-foreground/55 to-transparent" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-6 text-background">
          <p className="mb-6 text-sm font-bold tracking-[0.5em]">V E L O R A</p>
          <h1 className="font-display text-6xl font-black leading-[0.9] md:text-8xl">MOVE<br />BEYOND</h1>
          <p className="mt-6 max-w-xl text-lg text-background/85">
            Спорт пүүз, хувцас, туслах хэрэгсэл нэг дороос. Онлайнаар сонгож, салбараасаа авах эсвэл хүргүүлээрэй.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#products" className="rounded-md bg-background px-8 py-4 font-bold text-foreground">Дэлгүүр хэсэх</a>
            <Link to="/location" className="rounded-md border border-background px-8 py-4 font-bold transition-colors hover:bg-background/10">Манай хаяг</Link>
          </div>
        </div>
      </section>

      <section id="categories" className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-20 md:grid-cols-5">
        {categories.map((category) => (
          <button key={category.id} type="button" onClick={() => chooseCategory(category.id)} className="group text-center">
            <img src={category.image} alt={category.label} loading="lazy" className="aspect-square w-full rounded-lg bg-secondary object-contain transition-transform group-hover:scale-105" />
            <p className="mt-4 font-bold">{category.label}</p>
          </button>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <h2 className="mb-8 text-3xl font-bold">Топ брэндүүд</h2>
        <BrandMarquee />
      </section>

      <section id="about" className="bg-foreground py-20 text-center text-background">
        <Logo big />
        <p className="mx-auto mt-8 max-w-2xl px-6 text-xl text-background/70">
          <b className="text-background">VELORA</b> — спортын идэвхтэй өдөр бүрт зориулсан пүүз, хувцас, хэрэгслийн дэлгүүр
        </p>
        <div className="mx-auto my-8 h-0.5 w-16 bg-background" />
        <p className="font-bold tracking-[0.4em]">MOVE BEYOND</p>
      </section>

      <section id="products" className="mx-auto max-w-7xl scroll-mt-36 px-6 py-20">
        <h2 className="mb-6 text-3xl font-bold">Санал болгох</h2>
        <div className="mb-6 flex flex-wrap gap-3">
          {[{ id: "all" as const, label: "Бүгд" }, ...categories].map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => {
                setFilter(category.id);
                setApparelFilter("all");
              }}
              className={`rounded-full border px-6 py-2.5 font-medium ${
                filter === category.id ? "border-foreground bg-foreground text-background" : "hover:bg-secondary"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
        {filter === "apparel" && (
          <div className="mb-10 flex flex-wrap gap-2 border-l-4 border-foreground pl-4">
            {[{ id: "all" as const, label: "Бүх хувцас" }, ...apparelTypes].map((type) => (
              <button
                key={type.id}
                type="button"
                onClick={() => setApparelFilter(type.id)}
                className={`rounded-md px-4 py-2 text-sm font-semibold ${
                  apparelFilter === type.id ? "bg-foreground text-background" : "bg-secondary hover:bg-accent"
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
        )}
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 md:gap-8 lg:grid-cols-4">
          {shown.map((product) => <ProductCard key={product.id} product={product} />)}
          {shown.length === 0 && <p className="col-span-full text-muted-foreground">Бараа олдсонгүй.</p>}
        </div>
        <div className="mt-14 text-center">
          <button
            type="button"
            onClick={() => {
              setFilter("all");
              setApparelFilter("all");
              setQuery("");
            }}
            className="inline-flex items-center gap-2 rounded-md bg-foreground px-16 py-4 font-bold text-background"
          >
            Бүгдийг харах <ChevronRight className="size-4" />
          </button>
        </div>
      </section>
      <div id="contact" />
    </>
  );
}
