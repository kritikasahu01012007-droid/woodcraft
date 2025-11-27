import { Product } from './types';

// --- IMAGES ---
const chairImages = [
  "https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1567538096630-e99719137d53?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1503602642458-2321114458ad?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=600&auto=format&fit=crop"
];

const tableImages = [
  "https://images.unsplash.com/photo-1533090368676-1fd25485db88?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1577140917170-285929fb55b7?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1604578762246-41134e37f9cc?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?q=80&w=600&auto=format&fit=crop"
];

const sofaImages = [
  "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1493663284049-e3e5978a486f?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1540574163026-643ea20ade25?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1550254478-ead40cc54513?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1519947486511-46149fa0a254?q=80&w=600&auto=format&fit=crop"
];

const lampImages = [
  "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1513506003838-51630d683888?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1534349762913-961129f16ad8?q=80&w=600&auto=format&fit=crop"
];

const storageImages = [
  "https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1595856424368-232cb28d11c7?q=80&w=600&auto=format&fit=crop"
];

const allImages = [...chairImages, ...tableImages, ...sofaImages, ...lampImages, ...storageImages];

const categories = [
  { name: "Chair", images: chairImages },
  { name: "Table", images: tableImages },
  { name: "Sofa", images: sofaImages },
  { name: "Lighting", images: lampImages },
  { name: "Storage", images: storageImages },
  { name: "Decor", images: allImages }
];

const materials = ["Oak", "Walnut", "Teak", "Maple", "Mahogany", "Ash", "Pine", "Birch"];
const adjectives = ["Modern", "Vintage", "Minimalist", "Rustic", "Elegant", "Sleek", "Classic", "Urban"];

// --- PRODUCT GENERATION ---
export const products: Product[] = Array.from({ length: 40 }).map((_, i) => {
  const categoryObj = categories[i % categories.length];
  const material = materials[i % materials.length];
  const adjective = adjectives[i % adjectives.length];
  
  const typeNames: Record<string, string[]> = {
    "Chair": ["Lounge Chair", "Dining Chair", "Armchair", "Accent Chair", "Recliner", "Bar Stool"],
    "Table": ["Coffee Table", "Dining Table", "Side Table", "Console", "Desk", "End Table"],
    "Sofa": ["2-Seater", "Sectional", "Daybed", "Loveseat", "Ottoman", "Chesterfield"],
    "Storage": ["Bookshelf", "Credenza", "Wardrobe", "Cabinet", "Chest", "Media Unit"],
    "Lighting": ["Floor Lamp", "Table Lamp", "Pendant", "Sconce", "Chandelier", "Desk Lamp"],
    "Decor": ["Vase Set", "Wall Mirror", "Planter", "Sculpture", "Tray", "Bowl"]
  };
  
  const specificName = typeNames[categoryObj.name]?.[i % 6] || "Piece";
  const imageList = categoryObj.images;
  const image = imageList[i % imageList.length];

  // Generate price between ₹5,000 and ₹85,000
  const price = Math.floor(Math.random() * 80000) + 5000;

  return {
    id: i,
    name: `${adjective} ${material} ${specificName}`,
    price: price,
    image: image,
    category: categoryObj.name
  };
});

// --- SHIPPING LOGIC ---
export const calculateShipping = (pincode: string, orderValue: number = 0) => {
  const pinPrefix = pincode.substring(0, 3);
  const lastDigit = parseInt(pincode.slice(-1)) || 5;
  
  let distance = 0;

  // Distance Simulation based on Chhattisgarh Pincodes (Base: Bhilai)
  if (pinPrefix === '490') {
    // Bhilai / Durg Local (Closest)
    distance = 5 + (lastDigit * 1.5); // Approx 5-20 km
  } else if (pinPrefix === '491') {
    // Durg District Outskirts
    distance = 15 + (lastDigit * 4); // Approx 15-55 km
  } else if (pinPrefix === '492') {
    // Raipur
    distance = 35 + (lastDigit * 2); // Approx 35-55 km
  } else if (pinPrefix === '495') {
    // Bilaspur
    distance = 110 + (lastDigit * 3); // Approx 110-140 km
  } else {
    // Other / Outside Zone (Simulated Long Distance)
    distance = 250 + (lastDigit * 10);
  }
  
  distance = Math.round(distance);

  // --- Pricing Rules ---
  const isFree = orderValue > 50000;
  const isCustomQuote = distance > 200;
  
  let cost = 0;

  if (isFree) {
    cost = 0;
  } else if (isCustomQuote) {
    cost = 0; // Will show "Contact for Quote"
  } else {
    // Rate: ₹10 per km
    cost = distance * 10;
    // Minimum Shipping Charge: ₹100
    if (cost < 100) cost = 100;
  }

  return {
    cost,
    distance,
    isCustomQuote,
    isFree,
    baseLocation: "Bhilai, Chhattisgarh"
  };
};

// --- COMPANY INFO ---
export const COMPANY_INFO = {
  name: "Woodcraft",
  phone: "+91 93998 56553",
  email: "krishsahu825@gmail.com",
  instagram: "@thekrish_80",
  location: "Bhilai, Chhattisgarh",
  mission: "Delivering bespoke furniture made from natural wood."
};
