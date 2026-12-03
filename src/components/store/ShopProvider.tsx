import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getProductById, type ApparelType, type Category } from "@/lib/catalog";

export type CartItem = { productId: string; size: string; quantity: number };

type ShopContextValue = {
  items: CartItem[];
  cartCount: number;
  subtotal: number;
  cartOpen: boolean;
  query: string;
  filter: Category | "all";
  apparelFilter: ApparelType | "all";
  setCartOpen: (open: boolean) => void;
  setQuery: (query: string) => void;
  setFilter: (filter: Category | "all") => void;
  setApparelFilter: (filter: ApparelType | "all") => void;
  addItem: (productId: string, size: string, quantity?: number) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  removeItem: (productId: string, size: string) => void;
};

const ShopContext = createContext<ShopContextValue | null>(null);
const STORAGE_KEY = "velora-cart";

export function ShopProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [storageReady, setStorageReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Category | "all">("all");
  const [apparelFilter, setApparelFilter] = useState<ApparelType | "all">("all");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const validItems = parsed.filter(
            (item): item is CartItem =>
              typeof item === "object" &&
              item !== null &&
              "productId" in item &&
              "size" in item &&
              "quantity" in item &&
              typeof item.productId === "string" &&
              typeof item.size === "string" &&
              typeof item.quantity === "number" &&
              item.quantity > 0 &&
              Boolean(getProductById(item.productId)),
          );
          setItems(validItems);
        }
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    } finally {
      setStorageReady(true);
    }
  }, []);

  useEffect(() => {
    if (storageReady) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, storageReady]);

  const addItem = (productId: string, size: string, quantity = 1) => {
    setItems((current) => {
      const existing = current.find((item) => item.productId === productId && item.size === size);
      if (existing) {
        return current.map((item) =>
          item === existing ? { ...item, quantity: item.quantity + quantity } : item,
        );
      }
      return [...current, { productId, size, quantity }];
    });
    setCartOpen(true);
  };

  const removeItem = (productId: string, size: string) => {
    setItems((current) => current.filter((item) => item.productId !== productId || item.size !== size));
  };

  const updateQuantity = (productId: string, size: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId, size);
      return;
    }
    setItems((current) =>
      current.map((item) =>
        item.productId === productId && item.size === size ? { ...item, quantity } : item,
      ),
    );
  };

  const value = useMemo<ShopContextValue>(() => {
    const subtotal = items.reduce((sum, item) => {
      const product = getProductById(item.productId);
      return sum + (product?.price ?? 0) * item.quantity;
    }, 0);
    return {
      items,
      cartCount: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotal,
      cartOpen,
      query,
      filter,
      apparelFilter,
      setCartOpen,
      setQuery,
      setFilter,
      setApparelFilter,
      addItem,
      updateQuantity,
      removeItem,
    };
  }, [items, cartOpen, query, filter, apparelFilter]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) throw new Error("useShop must be used inside ShopProvider");
  return context;
}
