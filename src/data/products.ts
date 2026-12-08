import burgerImg from "@/assets/cat-burger.jpg";
import lavashImg from "@/assets/cat-lavash.jpg";
import hotdogImg from "@/assets/cat-hotdog.jpg";
import snacksImg from "@/assets/cat-snacks.jpg";
import drinksImg from "@/assets/cat-drinks.jpg";
import comboImg from "@/assets/combo.jpg";

export type CategoryId = "burger" | "lavash" | "hotdog" | "snacks" | "drinks";

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  category: CategoryId;
  image: string;
};

export const categories: { id: CategoryId | "all"; label: string; emoji: string }[] = [
  { id: "all", label: "Barchasi", emoji: "🍽️" },
  { id: "burger", label: "Burger", emoji: "🍔" },
  { id: "lavash", label: "Lavash", emoji: "🌯" },
  { id: "hotdog", label: "Hot-Dog", emoji: "🌭" },
  { id: "snacks", label: "Snacks", emoji: "🍟" },
  { id: "drinks", label: "Ichimliklar", emoji: "🥤" },
];

export const categoryImages: Record<CategoryId, string> = {
  burger: burgerImg,
  lavash: lavashImg,
  hotdog: hotdogImg,
  snacks: snacksImg,
  drinks: drinksImg,
};

export const comboImage = comboImg;

const raw: Omit<Product, "image">[] = [
  // BURGER
  { id: "b1", name: "Classic Burger", description: "Mol go'shti kotleti, salat, pomidor va maxsus sous", price: 26000, rating: 4.8, category: "burger" },
  { id: "b2", name: "Cheeseburger", description: "Ikki qavat cheddar pishloq va yumshoq bulochka", price: 29000, rating: 4.9, category: "burger" },
  { id: "b3", name: "Chicken Burger", description: "Xrustyashiy tovuq filesi va sarimsoqli sous", price: 27000, rating: 4.7, category: "burger" },
  { id: "b4", name: "Double Burger", description: "Ikkita katta kotlet, pishloq va bekon", price: 39000, rating: 4.9, category: "burger" },
  { id: "b5", name: "BBQ Burger", description: "Tutunlangan BBQ sous, qovurilgan piyoz", price: 35000, rating: 4.8, category: "burger" },
  { id: "b6", name: "Crispy Burger", description: "Krahmalli qoplamali tovuq va achchiq sous", price: 31000, rating: 4.6, category: "burger" },
  // LAVASH
  { id: "l1", name: "Classic Lavash", description: "Mol go'shti, kartoshka fri va sabzavotlar", price: 28000, rating: 4.8, category: "lavash" },
  { id: "l2", name: "Chicken Lavash", description: "Tovuq go'shti va yumshoq nozik sous", price: 27000, rating: 4.7, category: "lavash" },
  { id: "l3", name: "Cheese Lavash", description: "Erigan pishloq bilan to'ldirilgan lavash", price: 32000, rating: 4.8, category: "lavash" },
  { id: "l4", name: "Maxi Lavash", description: "Katta hajm, ikki barobar go'sht", price: 38000, rating: 4.9, category: "lavash" },
  { id: "l5", name: "Spicy Lavash", description: "Achchiq sevuvchilar uchun olovli ta'm", price: 30000, rating: 4.6, category: "lavash" },
  // HOT-DOG
  { id: "h1", name: "Classic Hot-Dog", description: "Yumshoq bulochka va issiq sosiska", price: 18000, rating: 4.6, category: "hotdog" },
  { id: "h2", name: "Cheese Hot-Dog", description: "Cheddar pishloq sousi bilan", price: 21000, rating: 4.7, category: "hotdog" },
  { id: "h3", name: "Double Hot-Dog", description: "Ikkita sosiska, ikki barobar mazza", price: 26000, rating: 4.8, category: "hotdog" },
  { id: "h4", name: "Spicy Hot-Dog", description: "Jalapeño va achchiq sous bilan", price: 23000, rating: 4.5, category: "hotdog" },
  // SNACKS
  { id: "s1", name: "French Fries", description: "Tilla rangli xrustyashiy kartoshka fri", price: 14000, rating: 4.7, category: "snacks" },
  { id: "s2", name: "Cheese Fries", description: "Pishloq sousi bilan kartoshka fri", price: 18000, rating: 4.8, category: "snacks" },
  { id: "s3", name: "Nuggets (9 dona)", description: "Yumshoq tovuq nagetslari va sous", price: 22000, rating: 4.7, category: "snacks" },
  { id: "s4", name: "Chicken Wings", description: "Marinadlangan tovuq qanotchalari", price: 29000, rating: 4.9, category: "snacks" },
  // DRINKS
  { id: "d1", name: "Coca-Cola 0.5", description: "Muzdek gazlangan ichimlik", price: 9000, rating: 4.8, category: "drinks" },
  { id: "d2", name: "Pepsi 0.5", description: "Muzdek gazlangan ichimlik", price: 9000, rating: 4.6, category: "drinks" },
  { id: "d3", name: "Fanta 0.5", description: "Apelsin ta'mli gazli ichimlik", price: 9000, rating: 4.7, category: "drinks" },
  { id: "d4", name: "Sprite 0.5", description: "Limon-laym ta'mli salqin ichimlik", price: 9000, rating: 4.7, category: "drinks" },
  { id: "d5", name: "Ice Tea", description: "Shaftolili muzli choy", price: 11000, rating: 4.8, category: "drinks" },
  { id: "d6", name: "Mineral Water", description: "Toza ichimlik suvi 0.5 l", price: 5000, rating: 4.9, category: "drinks" },
];

export const defaultProducts: Product[] = raw.map((p) => ({
  ...p,
  image: categoryImages[p.category],
}));

export type Promo = {
  id: string;
  title: string;
  items: string;
  price: number;
  oldPrice: number;
  badge: string;
};

export const promos: Promo[] = [
  { id: "p1", title: "BIG BURGER COMBO", items: "Double Burger + Fries + Cola", price: 59000, oldPrice: 71000, badge: "-17%" },
  { id: "p2", title: "LAVASH COMBO", items: "Lavash + Fries + Cola", price: 49000, oldPrice: 58000, badge: "-15%" },
  { id: "p3", title: "FAMILY COMBO", items: "4 Burger + 4 Cola + Fries", price: 149000, oldPrice: 186000, badge: "-20%" },
];
