export type CategoryType = 'all' | 'ayam' | 'ikan' | 'sapi' | 'sayuran' | 'sambal' | 'minuman' | 'paket';

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  categoryLabel: string;
  price: number;
  formattedPrice: string;
  portion?: string;
  desc: string;
  image: string;
  fallbackImage?: string;
  tag?: string;
  spicy: number; // 0 - 4
  isAvailable: boolean;
  isPopular?: boolean;
}

export type TableStatus = 'available' | 'occupied' | 'reserved';

export interface Table {
  id: string;
  number: string;
  name: string;
  type: string;
  capacity: number;
  status: TableStatus;
  currentOrder?: string | null;
}

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  note?: string;
}

export type OrderStatus = 'Menunggu' | 'Diproses' | 'Siap' | 'Selesai';

export interface Order {
  id: string;
  tableId: string;
  tableName: string;
  customerName: string;
  customerPhone?: string;
  orderTime: string;
  timestamp: number;
  status: OrderStatus;
  paymentStatus: string;
  notes?: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
}

export type ReservationStatus = 'Menunggu' | 'Dikonfirmasi' | 'Selesai' | 'Dibatalkan';

export interface Reservation {
  id: string;
  name: string;
  phone: string;
  date: string;
  readableDate: string;
  time: string;
  timeSlot: string;
  guests: number;
  area: string;
  event: string;
  status: ReservationStatus;
  notes?: string;
  createdAt?: number;
}
