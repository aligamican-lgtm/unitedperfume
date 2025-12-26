
import { NavItem } from './types';

export const BRANDS = [
  "Adidas", "Armani", "Azarro", "Bentley", "Britney Spears", "Burberry", "Bvlgari", 
  "Calvin Klein", "Carolina Herrera", "Cartier", "Chanel", "Coach", "Davidoff", 
  "Diesel", "Dior", "Dolce & Gabbana", "Elizabeth Arden", "Estee Lauder", 
  "Giorgio Armani", "Givenchy", "Gucci", "Guerlain", "Hermes", "Hugo Boss", 
  "Issey Miyake", "Jean Paul Gaultier", "Jimmy Choo", "Juicy Couture", "Kenzo", 
  "Lacoste", "Lancome", "Lanvin", "Mont Blanc", "Narciso Rodriguez", "Nautica", 
  "Paco Rabanne", "Prada", "Ralph Lauren", "Salvatore Ferragamo", "Tom Ford", 
  "Valentino", "Versace", "Viktor & Rolf", "YSL", "Zimaya"
];

export const TYPES = [
  "Arabian Perfumes", "Eau de Parfum", "Eau de Toilette", "Eau de Cologne", 
  "Deodorants", "Body Sprays", "After Shaves", "Body Lotions", "Shower Gels", 
  "Gift Sets", "Niche Fragrances", "Testers"
];

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#" },
  { label: "Brands", href: "#brands", dropdown: BRANDS },
  { label: "Categories", href: "#categories" },
  { label: "Types", href: "#types", dropdown: TYPES },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const TOP_BAR_TEXT = "Minimum order US$500.00 | Distributor of Authentic Perfumes | We Ship Worldwide";
