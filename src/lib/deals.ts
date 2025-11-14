// src/lib/deals.ts
import { Deal } from "../components/deals/DealCard";

export const demoDeals: Deal[] = [
  {
    id: "1",
    title: "60min Aromatherapy Massage",
    venue: "Serenity Day Spa",
    rating: 4.8,
    reviews: 245,
    distanceKm: 1.2,
    durationMin: 60,
    originalPrice: 120,
    discountedPrice: 60,
    discountPercent: 50,
    imageUrl:
      "https://images.pexels.com/photos/3738348/pexels-photo-3738348.jpeg?auto=compress&cs=tinysrgb&w=800",
    nextSlots: ["10:00 AM", "11:00 AM", "2:00 PM"],
  },
  {
    id: "2",
    title: "Hydrating Facial + LED",
    venue: "Glow Studio Paddington",
    rating: 4.9,
    reviews: 182,
    distanceKm: 2.4,
    durationMin: 75,
    originalPrice: 180,
    discountedPrice: 95,
    discountPercent: 47,
    imageUrl:
      "https://images.pexels.com/photos/3738345/pexels-photo-3738345.jpeg?auto=compress&cs=tinysrgb&w=800",
    nextSlots: ["1:30 PM", "3:00 PM"],
  },
];
