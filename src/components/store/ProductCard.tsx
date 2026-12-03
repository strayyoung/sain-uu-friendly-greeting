import { Link } from "@tanstack/react-router";
import { formatPrice, getDefaultSize, type Product } from "@/lib/catalog";
import { useShop } from "./ShopProvider";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useShop();

  return (
    <article className="group min-w-0">
      <Link to="/product/$productId" params={{ productId: product.id }} className="block">
        <div className="relative overflow-hidden rounded-lg bg-secondary">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="aspect-square w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
          {product.category === "sale" && (
            <span className="absolute left-2 top-2 rounded-full bg-destructive px-3 py-1 text-xs font-bold text-destructive-foreground">
              SALE
            </span>
          )}
        </div>
        <h3 className="mt-3 min-h-12 font-medium leading-6">{product.name}</h3>
      </Link>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xl font-bold">{formatPrice(product.price)}</p>
        <button
          type="button"
          onClick={() => addItem(product.id, getDefaultSize(product))}
          className="rounded-md bg-foreground px-3 py-2 text-sm font-bold text-background transition-opacity hover:opacity-85"
        >
          Сагслах
        </button>
      </div>
    </article>
  );
}
