export type Category = "shoes" | "sale" | "apparel" | "gear" | "bags";
export type ApparelType = "tshirt" | "sweatshirt" | "hoodie" | "shorts" | "compression" | "jacket";

export const categories: { id: Category; label: string; image: string }[] = [
  { id: "shoes", label: "Пүүз", image: "/images/shoe1.jpg" },
  { id: "sale", label: "Хямдралтай бараа", image: "/images/shoe2.jpg" },
  { id: "apparel", label: "Хувцас", image: "/images/hoodie.jpg" },
  { id: "gear", label: "Спортын туслах хэрэгсэл", image: "/images/sleeve.jpg" },
  { id: "bags", label: "Үүргэвч", image: "/images/backpack.jpg" },
];

export const apparelTypes: { id: ApparelType; label: string }[] = [
  { id: "tshirt", label: "Цамц" },
  { id: "sweatshirt", label: "Подволк" },
  { id: "hoodie", label: "Цамц, малгайтай" },
  { id: "shorts", label: "Шорт" },
  { id: "compression", label: "Компрешн өмсгөл" },
  { id: "jacket", label: "Хүрэм" },
];

export type SizeOption = { label: string; stock: number };
export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  category: Category;
  description: string;
  sizes: SizeOption[];
  apparelType?: ApparelType;
};

const shoeSizes: SizeOption[] = [
  { label: "36", stock: 0 },
  { label: "37", stock: 0 },
  { label: "38", stock: 2 },
  { label: "39", stock: 4 },
  { label: "40", stock: 2 },
  { label: "41", stock: 5 },
  { label: "42", stock: 3 },
  { label: "43", stock: 3 },
  { label: "44", stock: 0 },
  { label: "45", stock: 5 },
];

const clothingSizes: SizeOption[] = [
  { label: "S", stock: 4 },
  { label: "M", stock: 7 },
  { label: "L", stock: 5 },
  { label: "XL", stock: 3 },
  { label: "2XL", stock: 2 },
];

const oneSize: SizeOption[] = [{ label: "Нэг хэмжээ", stock: 8 }];

export const products: Product[] = [
  {
    id: "flight-6-galaxy",
    name: 'VELORA Flight 6 "Galaxy"',
    price: 559000,
    image: "/images/shoe1.jpg",
    category: "shoes",
    description: "Тоглолтын үеийн зөөлөн багтаамж, тогтвортой тулгууртай сагсан бөмбөгийн пүүз.",
    sizes: shoeSizes,
  },
  {
    id: "flight-5-mint",
    name: 'VELORA Flight 5 "Mint"',
    price: 499000,
    image: "/images/shoe2.jpg",
    category: "sale",
    description: "Хөнгөн, уян хатан бүтэцтэй, өдөр тутмын сургуулилт болон тоглолтонд зориулсан пүүз.",
    sizes: shoeSizes,
  },
  {
    id: "court-champion",
    name: 'VELORA Court "Champion"',
    price: 559000,
    image: "/images/shoe3.jpg",
    category: "shoes",
    description: "Талбай дээрх эргэлт, зогсолтыг дэмжих бат бөх гадна үетэй спорт пүүз.",
    sizes: shoeSizes,
  },
  {
    id: "rush-orange-frost",
    name: 'VELORA Rush "Orange Frost"',
    price: 459000,
    image: "/images/shoe4.jpg",
    category: "sale",
    description: "Хурдан хөдөлгөөнд зориулсан хөнгөн дэвсгэр, амьсгалдаг дэд бүтэцтэй пүүз.",
    sizes: shoeSizes,
  },
  {
    id: "shadow-black",
    name: 'VELORA Shadow "Black"',
    price: 599000,
    image: "/images/shoe5.jpg",
    category: "shoes",
    description: "Хар өнгийн цэвэр харагдац, хөлийг бэхлэх дэмжлэгтэй тоглолтын пүүз.",
    sizes: shoeSizes,
  },
  {
    id: "pro-university-red",
    name: 'VELORA Pro "University Red"',
    price: 399000,
    image: "/images/shoe6.jpg",
    category: "shoes",
    description: "Сургуулилт ба өдөр тутам хэрэглэхэд тохиромжтой тав тухтай спорт пүүз.",
    sizes: shoeSizes,
  },
  {
    id: "essential-hoodie",
    name: "VELORA Essential Hoodie",
    price: 189000,
    image: "/images/hoodie.jpg",
    category: "apparel",
    apparelType: "hoodie",
    description: "Зөөлөн дотоод өнгөлгөөтэй, малгайтай, өдөр тутмын спорт хувцас.",
    sizes: clothingSizes,
  },
  {
    id: "training-tee",
    name: "VELORA Training Цамц",
    price: 59000,
    image: "/images/tshirt.jpg",
    category: "apparel",
    apparelType: "tshirt",
    description: "Амьсгалдаг, хурдан хатдаг материалтай сургуулилтын богино ханцуйтай цамц.",
    sizes: clothingSizes,
  },
  {
    id: "everyday-sweatshirt",
    name: "VELORA Everyday Подволк",
    price: 129000,
    image: "/images/sweatshirt.jpg",
    category: "apparel",
    apparelType: "sweatshirt",
    description: "Чөлөөт загвар, зөөлөн материал, угтанатай ханцуйтай подволк.",
    sizes: clothingSizes,
  },
  {
    id: "court-shorts",
    name: "VELORA Court Шорт",
    price: 69000,
    image: "/images/shorts.jpg",
    category: "apparel",
    apparelType: "shorts",
    description: "Уян хатан бүсэлхүү, амьсгалдаг материалтай сагсан бөмбөгийн шорт.",
    sizes: clothingSizes,
  },
  {
    id: "compression-tights",
    name: "VELORA Компрешн өмсгөл",
    price: 79000,
    image: "/images/compression.jpg",
    category: "apparel",
    apparelType: "compression",
    description: "Биеийн хөдөлгөөнд дагаж сунах, сургуулилтыг дэмжих урт компрешн өмсгөл.",
    sizes: clothingSizes,
  },
  {
    id: "motion-jacket",
    name: "VELORA Motion Хүрэм",
    price: 169000,
    image: "/images/jacket.jpg",
    category: "apparel",
    apparelType: "jacket",
    description: "Хөнгөн жинтэй, цахилгаан халаалт болон гадаа хэрэглээнд тохиромжтой спорт хүрэм.",
    sizes: clothingSizes,
  },
  {
    id: "elite-backpack",
    name: "VELORA Elite Backpack",
    price: 229000,
    image: "/images/backpack.jpg",
    category: "bags",
    description: "Спортын хэрэгсэл, хувцас болон өдөр тутмын эд зүйлсээ зохион байгуулах олон хэсэгтэй үүргэвч.",
    sizes: oneSize,
  },
  {
    id: "knee-support",
    name: "VELORA Өвдөгний хамгаалалт",
    price: 79000,
    image: "/images/sleeve.jpg",
    category: "gear",
    description: "Сургуулилт ба тоглолтын үеэр өвдгийг дэмжих уян хатан хамгаалалт.",
    sizes: clothingSizes.slice(0, 4),
  },
];

export const getProductById = (id: string) => products.find((product) => product.id === id);
export const getDefaultSize = (product: Product) =>
  product.sizes.find((size) => size.stock > 0)?.label ?? product.sizes[0]?.label ?? "Нэг хэмжээ";
export const formatPrice = (n: number) => `${n.toLocaleString("en-US")} ₮`;
