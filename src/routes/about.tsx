import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MoveUpRight } from "lucide-react";
import { Logo } from "@/components/store/StoreLayout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Байгууллагын тухай — VELORA" },
      { name: "description", content: "VELORA спорт пүүз, хувцас, туслах хэрэгслийн дэлгүүрийн тухай." },
      { property: "og:title", content: "Байгууллагын тухай — VELORA" },
      { property: "og:description", content: "Спортын идэвхтэй өдөр бүрт зориулсан VELORA дэлгүүр." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="bg-foreground px-6 py-20 text-center text-background">
        <div className="mx-auto max-w-3xl">
          <Logo big />
          <div className="mx-auto my-8 h-0.5 w-16 bg-background" />
          <h1 className="text-4xl font-black tracking-tight md:text-6xl">MOVE BEYOND</h1>
          <p className="mx-auto mt-8 max-w-2xl text-xl leading-8 text-background/70">
            Спортын идэвхтэй өдөр бүрт зориулсан пүүз, хувцас, туслах хэрэгсэл.
          </p>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-sm font-bold tracking-[0.25em] text-muted-foreground">БИДНИЙ ТУХАЙ</p>
          <h2 className="mt-4 text-3xl font-black md:text-4xl">Хөдөлгөөнд тань зориулсан сонголт</h2>
          <p className="mt-6 leading-8 text-muted-foreground">
            VELORA нь сургуулилт, тоглолт, өдөр тутмын идэвхтэй амьдралд тохирох спорт барааг нэг дороос сонгох боломжийг бүрдүүлнэ. Та бараагаа онлайнаар сонгож, ойр салбараасаа авах эсвэл хүргэлтээр захиалах боломжтой.
          </p>
          <Link to="/location" className="mt-8 inline-flex items-center gap-2 rounded-md bg-foreground px-6 py-4 font-bold text-background">
            Салбаруудыг харах <ArrowRight className="size-5" />
          </Link>
        </div>
        <div className="relative overflow-hidden rounded-xl">
          <img src="/images/brand6.jpg" alt="Спортын идэвхтэй амьдрал" className="aspect-[4/3] w-full object-cover" />
          <MoveUpRight className="absolute bottom-5 right-5 size-10 text-background" />
        </div>
      </section>
    </>
  );
}
