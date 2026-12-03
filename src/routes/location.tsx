import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Clock3,
  Copy,
  Mail,
  MapPin,
  Navigation,
  Phone,
  PhoneCall,
  Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/location")({
  head: () => ({
    meta: [
      { title: "Хаяг, салбарууд — VELORA" },
      {
        name: "description",
        content:
          "VELORA-ийн Time Center, Саруул Центр, M Bank Arena салбарын хаяг, утас 95266213, цагийн хуваарь, интерактив газрын зураг.",
      },
      { property: "og:title", content: "Хаяг, салбарууд — VELORA" },
      {
        property: "og:description",
        content: "Гурван салбарын байршил, холбоо барих утас, цагийн хуваарь, газрын зураг.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LocationPage,
});

const branches = [
  {
    id: "time-center",
    name: "Time Center",
    image: "/images/hero.jpg",
    address: "3-р хорооллын нэгдсэн төвийн 2 давхарт, 201 тоот",
    phone: "9526 6213",
    hours: "Даваа–Баасан 09:00–18:00, Бямба–Ням 10:00–17:00",
    query: "Time Center, Улаанбаатар",
    landmark: "3-р хорооллын төв зам дагуу, автобусны буудлын дэргэд",
  },
  {
    id: "saruul-center",
    name: "Саруул Центр",
    image: "/images/branch-saruul.jpg",
    address: "Саруул центрийн 2 давхарт, 11 тоот",
    phone: "9526 6213",
    hours: "Даваа–Баасан 09:00–18:00, Бямба–Ням 10:00–17:00",
    query: "Саруул Центр, Улаанбаатар",
    landmark: "Баянмонгол хорооллын урд, төв хаалгаар ороод 2 давхарт",
  },
  {
    id: "mbank-arena",
    name: "M Bank Arena",
    image: "/images/branch-arena.jpg",
    address: "3, 4-р хорооллын нэгдсэн төвийн 1 давхарт, 108 тоот",
    phone: "9526 6213",
    hours: "Даваа–Баасан 09:00–18:00, Бямба–Ням 10:00–17:00",
    query: "M Bank Arena, Улаанбаатар",
    landmark: "Спортын төв цогцолборын 1 давхрын үүдний хэсэг",
  },
];

function LocationPage() {
  const [selectedBranch, setSelectedBranch] = useState(branches[0]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isOpenNow, setIsOpenNow] = useState<boolean | null>(null);

  useEffect(() => {
    // Check if within working hours in local time
    const now = new Date();
    const day = now.getDay(); // 0 is Sunday, 6 is Saturday
    const hour = now.getHours();
    const minute = now.getMinutes();
    const currentTime = hour + minute / 60;

    const isWeekday = day >= 1 && day <= 5;
    const open = isWeekday
      ? currentTime >= 9 && currentTime < 18
      : currentTime >= 10 && currentTime < 17;

    setIsOpenNow(open);
  }, []);

  const handleCopy = (branchId: string, address: string) => {
    void navigator.clipboard.writeText(address);
    setCopiedId(branchId);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  return (
    <>
      <section className="border-b bg-secondary py-12">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold tracking-[0.25em] text-muted-foreground">VELORA БАЙРШИЛ</p>
              <h1 className="mt-2 text-4xl font-black md:text-5xl">Хаяг, салбарууд</h1>
              <p className="mt-2 text-muted-foreground">
                Манай салбаруудаар зочлон бараагаа биечлэн сонирхох боломжтой.
              </p>
            </div>
            {isOpenNow !== null && (
              <div
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold border ${
                  isOpenNow
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                    : "border-muted-foreground/30 bg-muted text-muted-foreground"
                }`}
              >
                <span
                  className={`size-2.5 rounded-full ${
                    isOpenNow ? "bg-emerald-500 animate-pulse" : "bg-muted-foreground"
                  }`}
                />
                {isOpenNow ? "Одоо салбарууд нээлттэй" : "Одоогоор хаалттай"}
              </div>
            )}
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <div className="rounded-xl border bg-background p-6 shadow-xs">
              <div className="flex items-center justify-between">
                <Clock3 className="size-6 text-foreground" />
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Ажлын цаг
                </span>
              </div>
              <h2 className="mt-4 font-bold text-lg">Цагийн хуваарь</h2>
              <div className="mt-2 space-y-1 text-sm text-muted-foreground">
                <p>Даваа – Баасан: <span className="font-semibold text-foreground">09:00 – 18:00</span></p>
                <p>Бямба – Ням: <span className="font-semibold text-foreground">10:00 – 17:00</span></p>
              </div>
            </div>

            <div className="rounded-xl border bg-background p-6 shadow-xs">
              <div className="flex items-center justify-between">
                <Phone className="size-6 text-foreground" />
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Шууд залгах
                </span>
              </div>
              <h2 className="mt-4 font-bold text-lg">Утас</h2>
              <a
                href="tel:95266213"
                className="mt-2 inline-flex items-center gap-2 text-xl font-black text-foreground hover:underline"
              >
                <PhoneCall className="size-4" /> 9526 6213
              </a>
              <p className="mt-1 text-xs text-muted-foreground">Мэдээлэл болон захиалгын утас</p>
            </div>

            <div className="rounded-xl border bg-background p-6 shadow-xs">
              <div className="flex items-center justify-between">
                <Mail className="size-6 text-foreground" />
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Цахим шуудан
                </span>
              </div>
              <h2 className="mt-4 font-bold text-lg">Имэйл</h2>
              <a
                href="mailto:ganzorigbaaska348@gmail.com"
                className="mt-2 block break-all text-sm font-semibold text-foreground hover:underline"
              >
                ganzorigbaaska348@gmail.com
              </a>
              <p className="mt-1 text-xs text-muted-foreground">Хамтын ажиллагаа ба лавлагаа</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-black">Манай салбарууд</h2>
            <p className="mt-1 text-muted-foreground">Та өөрт ойр байрлах салбарыг сонгон очоорой.</p>
          </div>
          <p className="text-sm font-medium text-muted-foreground">Нийт 3 салбар ажиллаж байна</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {branches.map((branch) => {
            const isSelected = selectedBranch.id === branch.id;
            const isCopied = copiedId === branch.id;
            return (
              <article
                key={branch.id}
                className={`flex flex-col justify-between overflow-hidden rounded-xl border bg-background transition-all hover:shadow-md ${
                  isSelected ? "ring-2 ring-foreground" : ""
                }`}
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-secondary">
                    <img
                      src={branch.image}
                      alt={`${branch.name} салбар`}
                      className="size-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <button
                      type="button"
                      onClick={() => setSelectedBranch(branch)}
                      className="absolute bottom-3 right-3 rounded-full bg-background/90 backdrop-blur-xs px-3 py-1 text-xs font-bold shadow-sm hover:bg-background"
                    >
                      {isSelected ? "Сонгогдсон" : "Газрын зурагт үзэх"}
                    </button>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-2xl font-bold">{branch.name}</h3>
                      <span className="rounded bg-secondary px-2 py-0.5 text-xs font-semibold text-muted-foreground">
                        Салбар
                      </span>
                    </div>

                    <p className="mt-4 flex items-start gap-2.5 text-sm leading-6 text-muted-foreground">
                      <MapPin className="mt-0.5 size-4 shrink-0 text-foreground" />
                      <span>{branch.address}</span>
                    </p>

                    <p className="mt-2 text-xs text-muted-foreground pl-6">
                      Тайлбар: {branch.landmark}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t pt-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5 font-medium text-foreground">
                        <Phone className="size-3.5" /> {branch.phone}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(branch.id, branch.address)}
                        className="inline-flex items-center gap-1 rounded px-2 py-1 font-semibold hover:bg-secondary transition-colors"
                      >
                        {isCopied ? (
                          <>
                            <Check className="size-3.5 text-emerald-600" /> Хуулагдлаа
                          </>
                        ) : (
                          <>
                            <Copy className="size-3.5" /> Хаяг хуулах
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 border-t p-4 bg-secondary/30">
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                      branch.query,
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-md border bg-background px-3 py-2.5 text-xs font-bold hover:bg-secondary transition-colors"
                  >
                    <Navigation className="size-3.5" /> Чиглэл
                  </a>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      branch.query,
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-md bg-foreground px-3 py-2.5 text-xs font-bold text-background hover:bg-foreground/90 transition-colors"
                  >
                    Газрын зураг <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Map Embed */}
        <div className="mt-16 rounded-2xl border bg-background p-6 md:p-8 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="size-5 text-foreground" />
                <h3 className="text-xl font-black">Интерактив газрын зураг</h3>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                Одоогоор сонгогдсон салбар:{" "}
                <span className="font-bold text-foreground">{selectedBranch.name}</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {branches.map((branch) => (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => setSelectedBranch(branch)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all ${
                    selectedBranch.id === branch.id
                      ? "bg-foreground text-background shadow-xs"
                      : "border hover:bg-secondary text-foreground"
                  }`}
                >
                  {branch.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden rounded-xl border bg-muted">
            <iframe
              title={`${selectedBranch.name} байршил`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                selectedBranch.query,
              )}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
              className="size-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
