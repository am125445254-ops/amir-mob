export type AppView = 'home' | 'panel';

export type PanelTab =
  | 'dashboard'
  | 'orders'
  | 'profile'
  | 'addresses'
  | 'wishlist'
  | 'compared'
  | 'reviews'
  | 'questions'
  | 'wallet'
  | 'tickets';

export type CategoryTab = 'bestsellers' | 'flagship' | 'budget';

export type OrderStatus = 'pending' | 'shipped' | 'delivered' | 'returned';

export interface ProductSpecs {
  chipset: string;
  camera: string;
  battery: string;
  display: string;
  memory: string;
  warranty: string;
  colors: string[];
}

export interface Product {
  id: string;
  name: string;
  shortName: string;
  brand: string;
  image: string;
  price: number;
  oldPrice?: number;
  discountPercent?: number;
  stockLabel: string;
  stockTone: 'warning' | 'success';
  badge?: string;
  offerLabel?: string;
  rankLabel?: string;
  rating: number;
  shortSpecs: string;
  description: string;
  sections: Array<'amazing' | 'newest' | 'bestsellers' | 'flagship' | 'budget'>;
  specs: ProductSpecs;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  qty: number;
  image?: string;
  color?: string;
}

export interface UserProfile {
  name: string;
  phone: string;
  email: string;
  nationalId: string;
}

export interface Order {
  id: string;
  date: string;
  status: OrderStatus;
  statusLabel: string;
  title: string;
  subtitle: string;
  total: number;
  image: string;
  trackingCode?: string;
  step?: number;
}

export interface Address {
  id: string;
  title: string;
  city: string;
  fullAddress: string;
  postalCode: string;
  recipient: string;
  isDefault?: boolean;
}

export interface ReviewItem {
  id: string;
  productName: string;
  status: 'approved' | 'pending';
  rating: number;
  text: string;
  date: string;
}

export interface QuestionItem {
  id: string;
  question: string;
  answer?: string;
  date: string;
}

export interface WalletTransaction {
  id: string;
  title: string;
  date: string;
  amount: number;
  type: 'credit' | 'debit';
}

export interface SupportTicket {
  id: string;
  subject: string;
  body: string;
  date: string;
  status: 'closed' | 'open';
  reply?: string;
}

export interface Article {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  paragraphs: string[];
  takeaways: string[];
}
