import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Clock3, Mail, MapPin, Navigation, Phone } from "lucide-react";

export const Route = createFileRoute("/location")({
  head: () => ({
    meta: [
      { title: "Хаяг, салбарууд — VELORA" },
      { name: "description", content: "VELORA-ийн Time Center, Саруул Центр, M Bank Arena салбарын хаяг, утас, цагийн хуваарь, чиглэл." },
      { property: "og:title", content: "Хаяг, салбарууд — VELORA" },
      { property: "og:description", content: "Гурван салбарын байршил, холбоо барих мэдээлэл, цагийн хуваарь." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LocationPage,
});

const branches = [
  {
    name: "Time Center",
    image: "/images/hero.jpg",
    address: "3-р хорооллын нэгдсэн төвийн 2 давхарт, 201 тоот",
    query: "Time Center, Улаанбаатар",
  },
  {
    name: "Саруул Центр",
    image: "/images/brand2.jpg",
    address: "Саруул центрийн 2 давхарт, 11 тоот",
    query: "Саруул Центр, Улаанбаатар",
  },
  {
    name: "M Bank Arena",
    image: "/images/brand4.jpg",
    address: "3, 4-р хорооллын нэгдсэн төвийн 1 давхарт, 108 тоот",
    query: "M Bank Arena, Улаанбаатар",
  },
];

function LocationPage() {
  return (
    <>
      <section className="border-b bg-secondary py-12">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <p className="text-sm font-bold tracking-[0.25em] text-muted-foreground">VELORA</p>
          <h1 className="mt-3 text-4xl font-black md:text-5xl">Хаяг, салбарууд</h1>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <div className="rounded-xl bg-background p-6">
              <Clock3 className="size-6" />
              <h2 className="mt-4 font-bold">Цагийн хуваарь</h2>
              <p className="mt-2 text-muted-foreground">Өдөр бүр 10:00–20:00</p>
            </div>
            <div className="rounded-xl bg-background p-6">
              <Phone className="size-6" />
              <h2 className="mt-4 font-bold">Утас</h2>
              <p className="mt-2 text-muted-foreground">0000 0000</p>
            </div>
            <div className="rounded-xl bg-background p-6">
              <Mail className="size-6" />
              <h2 className="mt-4 font-bold">Имэйл</h2>
              <p className="mt-2 break-all text-muted-foreground">info@venora.mn</p>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="grid gap-8 lg:grid-cols-3">
          {branches.map((branch) => (
            <article key={branch.name} className="overflow-hidden rounded-xl border bg-background">
              <img src={branch.image} alt={`${branch.name} салбар`} className="aspect-[4/3] w-full object-cover" />
              <div className="p-6">
                <h2 className="text-2xl font-bold">{branch.name}</h2>
                <p className="mt-4 flex items-start gap-3 leading-6 text-muted-foreground">
                  <MapPin className="mt-1 size-5 shrink-0" /> {branch.address}
                </p>
                <div className="mt-7 grid grid-cols-2 gap-3">
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(branch.query)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-md border px-3 py-3 text-sm font-bold hover:bg-secondary"
                  >
                    <Navigation className="size-4" /> Чиглэл
                  </a>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.query)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-md bg-foreground px-3 py-3 text-sm font-bold text-background"
                  >
                    Газрын зураг <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
