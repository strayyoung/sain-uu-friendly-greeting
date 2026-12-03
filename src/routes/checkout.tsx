import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check, ChevronRight, MapPin, ShoppingBag, Truck } from "lucide-react";
import { formatPrice, getProductById } from "@/lib/catalog";
import { calculateOrderTotal, DELIVERY_FEE, getDeliveryFee, PICKUP_FEE, type DeliveryMethod } from "@/lib/checkout";
import { useShop } from "@/components/store/ShopProvider";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Захиалга баталгаажуулах — VELORA" },
      { name: "description", content: "Салбараас авах эсвэл хүргэлтээ сонгож, VELORA захиалгынхаа мэдээллийг шалгаарай." },
      { property: "og:title", content: "Захиалга баталгаажуулах — VELORA" },
      { property: "og:description", content: "Хүлээн авагчийн мэдээлэл, хүргэлтийн сонголт, захиалгын хураангуй." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CheckoutPage,
});

const pickupBranches = ["Time Center", "Саруул Центр", "M Bank Arena"];

function CheckoutPage() {
  const { items, subtotal } = useShop();
  const [method, setMethod] = useState<DeliveryMethod | null>(null);
  const [branch, setBranch] = useState(pickupBranches[0] ?? "Time Center");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [promo, setPromo] = useState("");
  const [promoMessage, setPromoMessage] = useState("");
  const [paymentMessage, setPaymentMessage] = useState("");

  const deliveryFee = getDeliveryFee(method);
  const total = calculateOrderTotal(subtotal, method);
  const validPhone = phone.replace(/\D/g, "").length === 8;
  const canPay =
    items.length > 0 &&
    method !== null &&
    name.trim().length >= 2 &&
    validPhone &&
    (method === "pickup" || address.trim().length >= 5);

  if (items.length === 0) {
    return (
      <section className="mx-auto grid min-h-[55vh] max-w-2xl place-items-center px-6 py-20 text-center">
        <div>
          <ShoppingBag className="mx-auto size-14 text-muted-foreground" />
          <h1 className="mt-6 text-3xl font-bold">Захиалга үүсгэх бараа алга</h1>
          <p className="mt-3 text-muted-foreground">Эхлээд дуртай бараагаа сонгож сагсандаа нэмнэ үү.</p>
          <Link to="/" className="mt-8 inline-flex rounded-md bg-foreground px-8 py-4 font-bold text-background">Дэлгүүр хэсэх</Link>
        </div>
      </section>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">Нүүр</Link><ChevronRight className="size-4" /><span className="text-foreground">Захиалга</span>
      </div>
      <h1 className="mt-5 text-3xl font-black md:text-4xl">Захиалга баталгаажуулах</h1>
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_420px]">
        <div className="space-y-8">
          <section>
            <h2 className="text-xl font-bold">Хүргэлтийн хэлбэр</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <button
                type="button"
                aria-pressed={method === "pickup"}
                onClick={() => { setMethod("pickup"); setPaymentMessage(""); }}
                className={`rounded-xl border-2 p-5 text-left ${method === "pickup" ? "border-foreground bg-secondary" : "hover:bg-secondary"}`}
              >
                <div className="flex items-center justify-between"><MapPin className="size-6" />{method === "pickup" && <Check className="size-5" />}</div>
                <p className="mt-4 font-bold">Салбараас авах</p>
                <p className="mt-1 text-muted-foreground">{formatPrice(PICKUP_FEE)}</p>
              </button>
              <button
                type="button"
                aria-pressed={method === "delivery"}
                onClick={() => { setMethod("delivery"); setPaymentMessage(""); }}
                className={`rounded-xl border-2 p-5 text-left ${method === "delivery" ? "border-foreground bg-secondary" : "hover:bg-secondary"}`}
              >
                <div className="flex items-center justify-between"><Truck className="size-6" />{method === "delivery" && <Check className="size-5" />}</div>
                <p className="mt-4 font-bold">Хүргэлтээр авах</p>
                <p className="mt-1 text-muted-foreground">{formatPrice(DELIVERY_FEE)}</p>
              </button>
            </div>
            {method === "pickup" && (
              <label className="mt-5 block text-sm font-semibold">
                Авах салбар
                <select value={branch} onChange={(event) => setBranch(event.target.value)} className="mt-2 w-full rounded-md border bg-background px-4 py-3 font-normal outline-hidden focus:ring-2 focus:ring-ring">
                  {pickupBranches.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
            )}
          </section>

          <section className="border-t pt-8">
            <h2 className="text-xl font-bold">Хүлээн авагчийн мэдээлэл</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-semibold">
                Нэр
                <input value={name} onChange={(event) => { setName(event.target.value); setPaymentMessage(""); }} autoComplete="name" placeholder="Таны нэр" className="mt-2 w-full rounded-md border bg-background px-4 py-3 font-normal outline-hidden focus:ring-2 focus:ring-ring" />
              </label>
              <label className="text-sm font-semibold">
                Утасны дугаар
                <input value={phone} onChange={(event) => { setPhone(event.target.value); setPaymentMessage(""); }} autoComplete="tel" inputMode="tel" placeholder="0000 0000" className="mt-2 w-full rounded-md border bg-background px-4 py-3 font-normal outline-hidden focus:ring-2 focus:ring-ring" />
                {phone.length > 0 && !validPhone && <span className="mt-2 block font-normal text-destructive">8 оронтой дугаар оруулна уу.</span>}
              </label>
            </div>
            {method === "delivery" && (
              <label className="mt-5 block text-sm font-semibold">
                Хүргэлтийн хаяг
                <textarea value={address} onChange={(event) => { setAddress(event.target.value); setPaymentMessage(""); }} rows={3} placeholder="Дүүрэг, хороо, байр, орц, хаалганы дугаар" className="mt-2 w-full rounded-md border bg-background px-4 py-3 font-normal outline-hidden focus:ring-2 focus:ring-ring" />
              </label>
            )}
          </section>
        </div>

        <aside className="rounded-xl bg-secondary p-6 lg:sticky lg:top-36">
          <h2 className="text-xl font-bold">Таны захиалга ({items.length})</h2>
          <div className="mt-5 max-h-80 space-y-4 overflow-y-auto pr-1">
            {items.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;
              return (
                <div key={`${item.productId}-${item.size}`} className="grid grid-cols-[56px_1fr_auto] gap-3 border-b pb-4">
                  <img src={product.image} alt="" className="size-14 rounded bg-background object-contain" />
                  <div className="min-w-0 text-sm">
                    <p className="font-semibold">{product.name}</p>
                    <p className="mt-1 text-muted-foreground">Хэмжээ: {item.size} · Тоо: {item.quantity}</p>
                  </div>
                  <p className="whitespace-nowrap text-sm font-bold">{formatPrice(product.price * item.quantity)}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-6">
            <label className="text-sm font-semibold">Промо код</label>
            <div className="mt-2 flex gap-2">
              <input value={promo} onChange={(event) => { setPromo(event.target.value); setPromoMessage(""); }} placeholder="Код оруулах" className="min-w-0 flex-1 rounded-md border bg-background px-4 py-3 outline-hidden focus:ring-2 focus:ring-ring" />
              <button type="button" onClick={() => setPromoMessage(promo.trim() ? "Энэ промо код хүчингүй байна." : "Промо кодоо оруулна уу.")} className="rounded-md border px-4 font-bold hover:bg-background">Шалгах</button>
            </div>
            {promoMessage && <p className="mt-2 text-sm text-muted-foreground">{promoMessage}</p>}
          </div>
          <dl className="mt-6 space-y-3 border-t pt-5">
            <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Барааны дүн</dt><dd className="font-semibold">{formatPrice(subtotal)}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Хүргэлт</dt><dd className="font-semibold">{method ? formatPrice(deliveryFee) : "Аргаа сонгоно уу"}</dd></div>
            {method === "pickup" && <div className="flex justify-between gap-4 text-sm"><dt className="text-muted-foreground">Авах салбар</dt><dd>{branch}</dd></div>}
            <div className="flex items-end justify-between gap-4 border-t pt-5"><dt className="font-bold">Нийт дүн</dt><dd className="text-2xl font-black">{method ? formatPrice(total) : `${formatPrice(subtotal)} + хүргэлт`}</dd></div>
          </dl>
          <button
            type="button"
            disabled={!canPay}
            onClick={() => setPaymentMessage("QPay төлбөр одоогоор холбогдоогүй байна. Таны захиалга баталгаажаагүй, төлбөр авагдаагүй.")}
            className="mt-6 w-full rounded-md bg-foreground py-4 font-bold text-background disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground"
          >
            QPay-ээр төлөх
          </button>
          {!canPay && <p className="mt-3 text-center text-sm text-muted-foreground">Үргэлжлүүлэхийн тулд хүргэлтийн арга, нэр, 8 оронтой утасны дугаараа бөглөнө үү.</p>}
          {paymentMessage && <p role="status" className="mt-4 rounded-md bg-background p-4 text-sm leading-6">{paymentMessage}</p>}
        </aside>
      </div>
    </div>
  );
}
