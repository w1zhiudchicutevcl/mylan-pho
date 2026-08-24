export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
}

// Placeholder photography — swap the src paths below with real photos
// of the restaurant. Suggested location: src/assets/images/
export const galleryImages: GalleryImage[] = [
  {
    id: "g1",
    src: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=1200&auto=format&fit=crop",
    alt: "Tô phở bò nóng hổi với rau thơm và chanh",
  },
  {
    id: "g2",
    src: "https://images.unsplash.com/photo-1626804475297-411f0e817f39?q=80&w=1200&auto=format&fit=crop",
    alt: "Không gian quán ấm cúng",
  },
  {
    id: "g3",
    src: "https://images.unsplash.com/photo-1559847844-5315695dadae?q=80&w=1200&auto=format&fit=crop",
    alt: "Gỏi cuốn tôm thịt tươi",
  },
  {
    id: "g4",
    src: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?q=80&w=1200&auto=format&fit=crop",
    alt: "Rau thơm và gia vị ăn kèm phở",
  },
  {
    id: "g5",
    src: "https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=1200&auto=format&fit=crop",
    alt: "Cà phê sữa đá kiểu Việt Nam",
  },
  {
    id: "g6",
    src: "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=1200&auto=format&fit=crop",
    alt: "Bàn ăn được bày biện với đũa và nước chấm",
  },
];

export interface DayHours {
  day: string;
  hours: string;
}

export const hours: DayHours[] = [
  { day: "Thứ Hai — Thứ Năm", hours: "10:30 SA – 8:30 CT" },
  { day: "Thứ Sáu — Thứ Bảy", hours: "10:30 SA – 9:30 CT" },
  { day: "Chủ Nhật", hours: "11:00 SA – 8:00 CT" },
];

export const restaurantInfo = {
  name: "Mylan Pho Express",
  addressLine1: "1234 Legacy Dr, Suite 140",
  addressLine2: "Plano, TX 75024",
  phone: "(469) 555-0142",
  phoneHref: "tel:4695550142",
  orderUrl: "https://order.example.com/mylan-pho-express",
  instagramUrl: "https://instagram.com/mylanphoexpress",
  mapsUrl: "https://maps.google.com/?q=Mylan+Pho+Express+Plano+TX",
};
