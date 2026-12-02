export type Category = "shoes" | "sale" | "apparel" | "gear" | "bags";

export const categories: { id: Category; label: string; image: string }[] = [
  { id: "shoes", label: "Пүүз", image: "/images/shoe1.jpg" },
  { id: "sale", label: "Хямдралтай бараа", image: "/images/shoe2.jpg" },
  { id: "apparel", label: "Хувцас", image: "/images/hoodie.jpg" },
  { id: "gear", label: "Спортын туслах хэрэгсэл", image: "/images/sleeve.jpg" },
  { id: "bags", label: "Үүргэвч", image: "/images/backpack.jpg" },
];

export type Product = { name: string; price: number; image: string; category: Category };

export const products: Product[] = [
  { name: 'Venora Flight 6 "Galaxy"', price: 559000, image: "/images/shoe1.jpg", category: "shoes" },
  { name: 'Venora Flight 5 "Mint"', price: 499000, image: "/images/shoe2.jpg", category: "sale" },
  { name: 'Venora Court "Champion"', price: 559000, image: "/images/shoe3.jpg", category: "shoes" },
  { name: 'Venora Rush "Orange Frost"', price: 459000, image: "/images/shoe4.jpg", category: "sale" },
  { name: 'Venora Shadow "Black"', price: 599000, image: "/images/shoe5.jpg", category: "shoes" },
  { name: 'Venora Pro "University Red"', price: 399000, image: "/images/shoe6.jpg", category: "shoes" },
  { name: "Venora Essential Hoodie", price: 189000, image: "/images/hoodie.jpg", category: "apparel" },
  { name: "Venora Elite Backpack", price: 229000, image: "/images/backpack.jpg", category: "bags" },
  { name: "Venora Өвдөгний хамгаалалт", price: 79000, image: "/images/sleeve.jpg", category: "gear" },
];

export const formatPrice = (n: number) => `${n.toLocaleString("en-US")} ₮`;
