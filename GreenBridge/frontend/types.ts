export interface Product {
  id: string;
  name: string;
  farmName: string;
  price: number;
  unit: string;
  image: string;
  category: string;
  isOrganic?: boolean;
  isSale?: boolean;
  isLocal?: boolean;
  rating?: number;
  reviewsCount?: number;
  description?: string;
  tags?: string[];
  stock?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerInitials: string;
  customerColor: string;
  date: string;
  status: 'Pending' | 'Completed' | 'Shipped' | 'Cancelled';
  total: number;
}

export interface Review {
  id: number;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  title: string;
  content: string;
}

export interface Category {
  name: string;
  image: string;
  icon?: string;
  isViewAll?: boolean;
}