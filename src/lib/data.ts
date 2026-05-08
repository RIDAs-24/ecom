export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  isFeatured?: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Premium Wireless Headphones",
    description: "Experience studio-quality sound with our flagship wireless headphones. Features active noise cancellation and 40-hour battery life.",
    price: 299.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop",
    rating: 4.8,
    reviews: 124,
    isFeatured: true,
  },
  {
    id: "2",
    name: "Minimalist Leather Watch",
    description: "A timeless piece for the modern individual. Genuine Italian leather strap with a scratch-resistant sapphire crystal face.",
    price: 189.00,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop",
    rating: 4.6,
    reviews: 89,
    isFeatured: true,
  },
  {
    id: "3",
    name: "Professional Camera Lens",
    description: "Capture every detail with precision. This 85mm f/1.8 lens is perfect for portraits and low-light photography.",
    price: 549.00,
    category: "Photography",
    image: "https://images.unsplash.com/photo-1526170315870-ef6856fd3aba?q=80&w=1000&auto=format&fit=crop",
    rating: 4.9,
    reviews: 56,
  },
  {
    id: "4",
    name: "Ergonomic Office Chair",
    description: "Designed for comfort and productivity. Fully adjustable lumbar support and breathable mesh back.",
    price: 349.99,
    category: "Furniture",
    image: "https://images.unsplash.com/photo-1592074522330-cfc592ed9443?q=80&w=1000&auto=format&fit=crop",
    rating: 4.7,
    reviews: 212,
    isFeatured: true,
  },
  {
    id: "5",
    name: "Smart Fitness Tracker",
    description: "Track your health and activity levels in real-time. Heart rate monitoring, GPS, and sleep tracking included.",
    price: 129.50,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?q=80&w=1000&auto=format&fit=crop",
    rating: 4.5,
    reviews: 342,
  },
  {
    id: "6",
    name: "Sustainable Bamboo Keyboard",
    description: "Eco-friendly and stylish. Handcrafted from natural bamboo with responsive mechanical switches.",
    price: 95.00,
    category: "Computing",
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=1000&auto=format&fit=crop",
    rating: 4.4,
    reviews: 67,
  }
];

export const categories = [
  "All",
  "Electronics",
  "Accessories",
  "Photography",
  "Furniture",
  "Computing"
];
