export interface User {
  id: string;
  name: string;
  role: 'cooperative' | 'wholesaler' | 'warehouse';
  company: string;
  phone: string;
  email?: string;
  created_at: string;
}

export interface Source {
  id: string;
  user_id: string;
  origin: string;
  spec: string;
  moisture: number;
  location: string;
  price: number;
  quantity: number;
  unit: string;
  description?: string;
  status: string;
  created_at: string;
  user?: User;
}

export interface Demand {
  id: string;
  user_id: string;
  origin?: string;
  spec: string;
  moisture?: number;
  quantity: number;
  unit: string;
  price?: number;
  description?: string;
  status: string;
  created_at: string;
  user?: User;
}

export interface Order {
  id: string;
  source_id: string;
  buyer_id: string;
  seller_id: string;
  quantity: number;
  price: number;
  total_amount: number;
  status: 'pending' | 'deposit_paid' | 'inspected' | 'balance_paid' | 'outbound' | 'completed' | 'cancelled';
  contract_url?: string;
  created_at: string;
  updated_at: string;
  buyer?: User;
  seller?: User;
  source?: Source;
}

export interface Inspection {
  id: string;
  order_id: string;
  photos: string[];
  quality: 'excellent' | 'good' | 'average' | 'poor';
  notes?: string;
  created_at: string;
}

export interface Settlement {
  id: string;
  order_id: string;
  deposit: number;
  deposit_status: 'pending' | 'paid' | 'refunded';
  balance: number;
  balance_status: 'pending' | 'paid';
  total_amount: number;
  created_at: string;
  updated_at: string;
}

export interface Logistics {
  id: string;
  order_id: string;
  carrier?: string;
  vehicle?: string;
  driver_name?: string;
  driver_phone?: string;
  status: 'pending' | 'picked' | 'in_transit' | 'delivered';
  tracking_number?: string;
  location: {
    latitude: number;
    longitude: number;
    address: string;
  };
  created_at: string;
  updated_at: string;
}

export interface Favorite {
  id: string;
  user_id: string;
  target_id: string;
  target_type: 'user' | 'source';
  created_at: string;
}

export interface Review {
  id: string;
  order_id: string;
  reviewer_id: string;
  target_id: string;
  rating: number;
  comment?: string;
  created_at: string;
  target_user?: User;
}

export interface PriceAlert {
  id: string;
  user_id: string;
  spec: string;
  target_price: number;
  condition: 'above' | 'below';
  enabled: boolean;
  created_at: string;
}

export interface Inquiry {
  id: string;
  source_id: string;
  buyer_id: string;
  quantity: number;
  price?: number;
  remark?: string;
  status: 'pending' | 'negotiating' | 'accepted' | 'rejected' | 'expired';
  created_at: string;
  source?: Source;
  buyer?: User;
}

export interface Quote {
  id: string;
  demand_id: string;
  seller_id: string;
  price: number;
  quantity: number;
  remark?: string;
  status: 'pending' | 'negotiating' | 'accepted' | 'rejected' | 'expired';
  created_at: string;
  demand?: Demand;
  seller?: User;
}

export interface OutboundReservation {
  id: string;
  order_id: string;
  date: string;
  time: string;
  vehicle?: string;
  driver_name?: string;
  driver_phone?: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  created_at: string;
  order?: Order;
}

export interface Favorite {
  id: string;
  user_id: string;
  target_id: string;
  target_type: 'user' | 'source';
  created_at: string;
  target_user?: User;
  target_source?: Source;
}

export interface PriceTrend {
  date: string;
  price: number;
  volume: number;
}

export interface MarketStats {
  today_price: number;
  yesterday_price: number;
  price_change: number;
  price_change_percent: number;
  total_volume: number;
  active_sources: number;
  active_demands: number;
  pending_orders: number;
}

export const ORIGINS = ['金乡', '邳州', '苍山', '莱芜', '安丘', '寿光', '中牟', '杞县'];
export const SPECS = ['5.0cm以上', '4.5-5.0cm', '4.0-4.5cm', '3.5-4.0cm', '3.0-3.5cm'];
export const MOISTURE_OPTIONS = [
  { label: '≤60%', value: 60 },
  { label: '60%-70%', value: 70 },
  { label: '70%-80%', value: 80 },
  { label: '>80%', value: 100 },
];
