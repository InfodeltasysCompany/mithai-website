import kajuKatli from '../assets/kaju-katli.jpg';
import gulabJamun from '../assets/gulab-jamun.jpg';
import rasmalai from '../assets/ras-malai.jpg';
import motichoor from '../assets/motichoor-laddoo.jpg';
import jalebi from '../assets/jalebi.jpg';
import Priya from '../assets/praya.jpg';
import Rajesh from '../assets/snha.jpg';
import Amit from '../assets/amit.jpg';



export const sweetsData = [
  {
    id: 1,
    name: "Kaju Katli",
    price: "₹599",
    priceValue: 599,
    desc: "Diamond-shaped cashew fudge with silver vark - a royal indulgence that melts in your mouth",
    image: kajuKatli,
    icon: "🧡",
    category: "premium",
    ingredients: "Cashew nuts, Sugar, Silver leaf, Cardamom",
    weight: "500g"
  },
  {
    id: 2,
    name: "Gulab Jamun",
    price: "₹349",
    priceValue: 349,
    desc: "Soft, spongy milk solids in aromatic sugar syrup - hot and delicious",
    image:gulabJamun,
    icon: "🍯",
    category: "classic",
    ingredients: "Milk solids, Maida, Sugar, Rose water, Cardamom",
    weight: "6 pieces"
  },
  {
    id: 3,
    name: "Ras Malai",
    price: "₹449",
    priceValue: 449,
    desc: "Creamy cottage cheese discs in sweetened, thickened milk with saffron",
    image: rasmalai,
    icon: "🥛",
    category: "premium",
    ingredients: "Paneer, Milk, Sugar, Saffron, Cardamom, Pistachios",
    weight: "4 pieces"
  },
  {
    id: 4,
    name: "Motichoor Laddoo",
    price: "₹399",
    priceValue: 399,
    desc: "Tiny gram flour pearls, pure desi ghee, and sugar - festive favorite",
    image: motichoor,
    icon: "🟡",
    category: "classic",
    ingredients: "Gram flour, Desi ghee, Sugar, Cardamom, Nuts",
    weight: "500g"
  },
  {
    id: 5,
    name: "Jalebi",
    price: "₹249",
    priceValue: 249,
    desc: "Crispy spirals soaked in saffron-infused sugar syrup - hot & crispy",
    image: jalebi,
    icon: "🌀",
    category: "classic",
    ingredients: "Maida, Yogurt, Sugar, Saffron, Cardamom",
    weight: "250g"
  }
];

export const testimonialsData = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Mumbai",
    text: "Best mithai I've ever had! The Kaju Katli is absolutely divine. Will order again!",
    rating: 5,
    image: Priya
  },
  {
    id: 2,
    name: "Rajesh Khanna",
    location: "Delhi",
    text: "Authentic taste, fresh ingredients, and beautiful packaging. Highly recommended!",
    rating: 5,
    image: Rajesh
  },
  {
    id: 3,
    name: "Amit ",
    location: "Bangalore",
    text: "Their Gulab Jamuns remind me of my grandmother's recipe. Pure bliss!",
    rating: 5,
    image: Amit
  }
];

export const categories = [
  { id: 1, name: "All", value: "all" },
  { id: 2, name: "Premium", value: "premium" },
  { id: 3, name: "Classic", value: "classic" }
];

export const getProductById = (id) => {
  return sweetsData.find(sweet => sweet.id === parseInt(id));
};

export const getProductsByCategory = (category) => {
  if (category === "all") return sweetsData;
  return sweetsData.filter(sweet => sweet.category === category);
};