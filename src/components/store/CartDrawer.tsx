import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { formatPrice, getProductById } from "@/lib/catalog";
import { useShop } from "./ShopProvider";

export function CartDrawer() {
  const { items, subtotal, cartOpen, setCartOpen, updateQuantity, removeItem } = useShop();
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    if (!cartOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCartOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [cartOpen, setCartOpen]);

  if (!cartOpen) return null;

  return (
    <div className="fixed inset-0 z-[70]">
      <button
        type="button"
        aria-label="Сагс хаах"
        onClick={() => setCartOpen(false)}
        className="absolute inset-0 size-full cursor-default bg-foreground/55"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className="absolute inset-y-0 right-0 flex w-full max-w-xl flex-col bg-background text-foreground shadow-2xl"
      >
        <div className="flex items-center justify-between border-b px-6 py-5">
          <h2 id="cart-title" className="text-2xl font-bold">
            Сагс <span className="font-normal text-muted-foreground">({items.length})</span>
          </h2>
          <button type="button" aria-label="Сагс хаах" onClick={() => setCartOpen(false)} className="rounded-md p-2 hover:bg-secondary">
            <X className="size-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6">
          {items.length === 0 ? (
            <div className="grid h-full place-items-center text-center">
              <div>
                <ShoppingBag className="mx-auto size-12 text-muted-foreground" />
                <p className="mt-4 text-xl font-bold">Таны сагс хоосон байна</p>
                <p className="mt-2 text-muted-foreground">Дуртай бараагаа сонгоод сагсандаа нэмээрэй.</p>
              </div>
            </div>
          ) : (
            items.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;
              return (
                <div key={`${item.productId}-${item.size}`} className="grid grid-cols-[88px_1fr_auto] gap-4 border-b py-6">
                  <img src={product.image} alt="" className="size-22 rounded-md bg-secondary object-contain" />
                  <div className="min-w-0">
                    <p className="font-semibold">{product.name}</p>
                    <p className="mt-1 text-sm text-muted-foreground">Хэмжээ: {item.size}</p>
                    <div className="mt-4 inline-flex items-center rounded-md border">
                      <button
                        type="button"
                        aria-label={`${product.name} тоог хасах`}
                        onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)}
                        className="p-2.5 hover:bg-secondary"
                      >
                        <Minus className="size-4" />
                      </button>
                      <span className="min-w-8 text-center font-semibold">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`${product.name} тоог нэмэх`}
                        onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)}
                        className="p-2.5 hover:bg-secondary"
                      >
                        <Plus className="size-4" />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between gap-4">
                    <button
                      type="button"
                      aria-label={`${product.name} сагсаас хасах`}
                      onClick={() => removeItem(item.productId, item.size)}
                      className="rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
                    >
                      <X className="size-4" />
                    </button>
                    <p className="whitespace-nowrap font-bold">{formatPrice(product.price * item.quantity)}</p>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="border-t p-6">
          <div className="flex items-center justify-between gap-4 text-lg">
            <span className="text-muted-foreground">Нийт дүн</span>
            <strong className="text-2xl">{formatPrice(subtotal)}</strong>
          </div>
          <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm font-semibold">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(event) => setAccepted(event.target.checked)}
              className="mt-0.5 size-4 accent-current"
            />
            <span className="underline">Үйлчилгээний нөхцөлийг зөвшөөрч байна</span>
          </label>
          <Link
            to="/checkout"
            onClick={(event) => {
              if (!accepted || items.length === 0) {
                event.preventDefault();
                return;
              }
              setCartOpen(false);
            }}
            aria-disabled={!accepted || items.length === 0}
            className={`mt-5 block rounded-md py-4 text-center font-bold ${
              accepted && items.length > 0
                ? "bg-foreground text-background"
                : "pointer-events-auto cursor-not-allowed bg-muted text-muted-foreground"
            }`}
          >
            Худалдаж авах
          </Link>
          <button type="button" onClick={() => setCartOpen(false)} className="mt-4 w-full text-center text-sm underline">
            Үргэлжлүүлэн дэлгүүр хэсэх
          </button>
        </div>
      </aside>
    </div>
  );
}
