export const clothingItems = [
  {
    id: 1,
    title: "Veste en denim vintage",
    size: "M",
    brand: "Levi's",
    match: 96,
    image: "https://images.unsplash.com/photo-1543076437-31f0c8eb4d5d?w=600&q=80",
    owner: "Camille",
    distance: "1,2 km",
  },
  {
    id: 2,
    title: "Robe fleurie d'ete",
    size: "S",
    brand: "Sandro",
    match: 91,
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80",
    owner: "Lea",
    distance: "2,4 km",
  },
  {
    id: 3,
    title: "Blazer oversize beige",
    size: "L",
    brand: "Mango",
    match: 88,
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&q=80",
    owner: "Ines",
    distance: "0,8 km",
  },
  {
    id: 4,
    title: "Pull cachemire bordeaux",
    size: "M",
    brand: "Uniqlo",
    match: 94,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80",
    owner: "Julie",
    distance: "3,1 km",
  },
];

export const chatMessages = [
  { id: 1, sender: "Camille", text: "Salut ! Ta veste m'interesse beaucoup", time: "14:32", isMe: false },
  { id: 2, sender: "Moi", text: "Super ! On peut se voir samedi ?", time: "14:35", isMe: true },
  { id: 3, sender: "Camille", text: "Parfait, je suis pres du canal Saint-Martin", time: "14:36", isMe: false },
  { id: 4, sender: "Moi", text: "Genial, rendez-vous a 15h au cafe du coin", time: "14:38", isMe: true },
];

export const mapPoints = [
  { id: 1, name: "Camille", x: 28, y: 42, active: true },
  { id: 2, name: "Lea", x: 62, y: 35, active: false },
  { id: 3, name: "Ines", x: 45, y: 68, active: false },
  { id: 4, name: "Julie", x: 78, y: 55, active: false },
];

export const stats = [
  { label: "Echanges realises", value: "12 400+", icon: "swap" },
  { label: "Membres actifs", value: "8 200", icon: "users" },
  { label: "Villes couvertes", value: "47", icon: "map" },
  { label: "Taux de satisfaction", value: "98%", icon: "star" },
];

export const navLinks = [
  { label: "Accueil", href: "#accueil" },
  { label: "Matching", href: "#matching" },
  { label: "Essayage", href: "#essayage" },
  { label: "Chat", href: "#chat" },
  { label: "Carte", href: "#carte" },
];

export const fittingItems = [
  {
    id: 1,
    name: "Robe midi",
    image: "https://images.unsplash.com/photo-1595777457583-95e059ee5818?w=400&q=80",
  },
  {
    id: 2,
    name: "Blazer",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&q=80",
  },
  {
    id: 3,
    name: "Jean slim",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&q=80",
  },
];
