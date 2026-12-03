import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Check, ChevronRight, MapPin, Minus, Plus, Truck } from "lucide-react";
import { categories, formatPrice, getDefaultSize, getProductById, products } from "@/lib/catalog";
import { DELIVERY_FEE } from "@/lib/checkout";
import { ProductCard } from "@/components/store/ProductCard";
import { useShop } from "@/components/store/ShopProvider";

export const Route = createFileRoute("/product/$productId")({
  loader: ({ params }) => {
    const product = getProductById(params.productId);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.name ?? "Бараа"} — VELORA` },
      { name: "description", content: loaderData?.description ?? "VELORA спорт барааны дэлгэрэнгүй мэдээлэл." },
      { property: "og:title", content: `${loaderData?.name ?? "Бараа"} — VELORA` },
      { property: "og:description", content: loaderData?.description ?? "VELORA спорт барааны дэлгэрэнгүй мэдээлэл." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductPage,
});

function ProductPage() {
  const product = Route.useLoaderData();
  const navigate = useNavigate();
  const { addItem, setCartOpen } = useShop();
  const [size, setSize] = useState(getDefaultSize(product));
  const [quantity, setQuantity] = useState(1);
  const selectedStock = product.sizes.find((option) => option.label === size)?.stock ?? 0;
  const categoryLabel = categories.find((category) => category.id === product.category)?.label ?? "Бараа";
  const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);

  const buyNow = () => {
    addItem(product.id, size, quantity);
    setCartOpen(false);
    void navigate({ to: "/checkout" });
  };

  return (
    <>
      <div className="mx-auto max-w-7xl px-4 py-6 md:px-6">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Нүүр</Link>
          <ChevronRight className="size-4" />
          <span>{categoryLabel}</span>
          <ChevronRight className="size-4" />
          <span className="text-foreground">{product.name}</span>
        </nav>
      </div>
      <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-20 md:px-6 lg:grid-cols-2 lg:gap-16">
        <div className="self-start rounded-xl bg-secondary p-4 lg:sticky lg:top-36">
          <img src={product.image} alt={product.name} className="aspect-square w-full object-contain" />
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-muted-foreground">VELORA</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">{product.name}</h1>
          <p className="mt-5 text-3xl font-bold">{formatPrice(product.price)}</p>

          <div className="mt-8 rounded-xl bg-secondary p-5">
            <Link to="/location" className="flex items-start gap-3 border-b border-border pb-4">
              <MapPin className="mt-0.5 size-5 shrink-0" />
              <div>
                <p className="font-bold">Салбараас авах — 0 ₮</p>
                <p className="mt-1 text-sm text-muted-foreground">Time Center · Саруул Центр · M Bank Arena</p>
              </div>
            </Link>
            <div className="flex items-start gap-3 pt-4">
              <Truck className="mt-0.5 size-5 shrink-0" />
              <div>
                <p className="font-bold">Хүргэлтээр авах — {formatPrice(DELIVERY_FEE)}</p>
                <p className="mt-1 text-sm text-muted-foreground">Хүргэлтийн хэлбэрийг захиалга баталгаажуулахдаа сонгоно.</p>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <div className="flex items-center justify-between">
              <h2 className="font-bold">Хэмжээ сонгох</h2>
              <span className="text-sm text-muted-foreground">{selectedStock > 0 ? `${selectedStock} ширхэг нөөцтэй` : "Дууссан"}</span>
            </div>
            <div className="mt-4 grid grid-cols-5 gap-2">
              {product.sizes.map((option) => (
                <button
                  key={option.label}
                  type="button"
                  disabled={option.stock === 0}
                  onClick={() => {
                    setSize(option.label);
                    setQuantity(1);
                  }}
                  className={`relative rounded-md border px-2 py-3 text-sm font-semibold ${
                    size === option.label ? "border-foreground bg-foreground text-background" : "hover:bg-secondary"
                  } disabled:cursor-not-allowed disabled:opacity-35 disabled:line-through`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <h2 className="font-bold">Тоо хэмжээ</h2>
            <div className="mt-3 inline-flex items-center rounded-md border">
              <button type="button" aria-label="Тоог хасах" onClick={() => setQuantity((value) => Math.max(1, value - 1))} className="p-3 hover:bg-secondary">
                <Minus className="size-5" />
              </button>
              <span className="min-w-14 text-center text-lg font-bold">{quantity}</span>
              <button
                type="button"
                aria-label="Тоог нэмэх"
                disabled={quantity >= selectedStock}
                onClick={() => setQuantity((value) => Math.min(selectedStock, value + 1))}
                className="p-3 hover:bg-secondary disabled:opacity-30"
              >
                <Plus className="size-5" />
              </button>
            </div>
          </div>

          <div className="mt-8 grid gap-3">
            <button
              type="button"
              disabled={!size || selectedStock === 0}
              onClick={() => addItem(product.id, size, quantity)}
              className="rounded-md border-2 border-foreground py-4 font-bold hover:bg-secondary disabled:opacity-40"
            >
              Сагсанд нэмэх
            </button>
            <button
              type="button"
              disabled={!size || selectedStock === 0}
              onClick={buyNow}
              className="rounded-md bg-foreground py-4 font-bold text-background hover:opacity-90 disabled:opacity-40"
            >
              Худалдан авах · {formatPrice(product.price * quantity)}
            </button>
          </div>

          <div className="mt-10 border-t pt-8">
            <h2 className="text-xl font-bold">Дэлгэрэнгүй</h2>
            <p className="mt-4 leading-7 text-muted-foreground">{product.description}</p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex gap-3"><Check className="size-5 shrink-0" /> Хэмжээ, тоо хэмжээгээ сонгоод сагсандаа нэмнэ.</li>
              <li className="flex gap-3"><Check className="size-5 shrink-0" /> Гурван салбараас үнэгүй авах боломжтой.</li>
              <li className="flex gap-3"><Check className="size-5 shrink-0" /> Хүргэлтийн төлбөр {formatPrice(DELIVERY_FEE)}.</li>
            </ul>
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="border-t">
          <div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
            <h2 className="mb-8 text-2xl font-bold">Төстэй бараа</h2>
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              {related.map((item) => <ProductCard key={item.id} product={item} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
