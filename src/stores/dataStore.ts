import { create } from 'zustand';
import { Source, Demand, Order, Logistics, Settlement, Review, PriceAlert, PriceTrend, MarketStats, Inquiry, Quote, OutboundReservation, Favorite, Inspection } from '../types';
import { mockSources, mockDemands, mockOrders, mockLogistics, mockSettlements, mockReviews, mockPriceAlerts, mockPriceTrends, mockMarketStats, mockInquiries, mockQuotes, mockOutboundReservations, mockFavorites } from '../data/mockData';

interface DataStore {
  sources: Source[];
  demands: Demand[];
  orders: Order[];
  logistics: Logistics[];
  settlements: Settlement[];
  reviews: Review[];
  priceAlerts: PriceAlert[];
  priceTrends: PriceTrend[];
  marketStats: MarketStats;
  inquiries: Inquiry[];
  quotes: Quote[];
  reservations: OutboundReservation[];
  favorites: Favorite[];
  inspections: Inspection[];
  setSources: (sources: Source[]) => void;
  setDemands: (demands: Demand[]) => void;
  setOrders: (orders: Order[]) => void;
  addSource: (source: Source) => void;
  addDemand: (demand: Demand) => void;
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  addReview: (review: Review) => void;
  addPriceAlert: (alert: PriceAlert) => void;
  togglePriceAlert: (alertId: string) => void;
  addInquiry: (inquiry: Inquiry) => void;
  addQuote: (quote: Quote) => void;
  addReservation: (reservation: OutboundReservation) => void;
  addFavorite: (favorite: Favorite) => void;
  removeFavorite: (favoriteId: string) => void;
  addInspection: (inspection: Inspection) => void;
  updateLogistics: (logisticsId: string, updates: Partial<Logistics>) => void;
}

export const useDataStore = create<DataStore>((set) => ({
  sources: mockSources,
  demands: mockDemands,
  orders: mockOrders,
  logistics: mockLogistics,
  settlements: mockSettlements,
  reviews: mockReviews,
  priceAlerts: mockPriceAlerts,
  priceTrends: mockPriceTrends,
  marketStats: mockMarketStats,
  inquiries: mockInquiries,
  quotes: mockQuotes,
  reservations: mockOutboundReservations,
  favorites: mockFavorites,
  inspections: [],
  setSources: (sources) => set({ sources }),
  setDemands: (demands) => set({ demands }),
  setOrders: (orders) => set({ orders }),
  addSource: (source) => set((state) => ({ sources: [source, ...state.sources] })),
  addDemand: (demand) => set((state) => ({ demands: [demand, ...state.demands] })),
  addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
  updateOrderStatus: (orderId, status) => set((state) => ({
    orders: state.orders.map((order) =>
      order.id === orderId ? { ...order, status, updated_at: new Date().toISOString() } : order
    ),
  })),
  addReview: (review) => set((state) => ({ reviews: [review, ...state.reviews] })),
  addPriceAlert: (alert) => set((state) => ({ priceAlerts: [alert, ...state.priceAlerts] })),
  togglePriceAlert: (alertId) => set((state) => ({
    priceAlerts: state.priceAlerts.map((alert) =>
      alert.id === alertId ? { ...alert, enabled: !alert.enabled } : alert
    ),
  })),
  addInquiry: (inquiry) => set((state) => ({ inquiries: [inquiry, ...state.inquiries] })),
  addQuote: (quote) => set((state) => ({ quotes: [quote, ...state.quotes] })),
  addReservation: (reservation) => set((state) => ({ reservations: [reservation, ...state.reservations] })),
  addFavorite: (favorite) => set((state) => ({ favorites: [favorite, ...state.favorites] })),
  removeFavorite: (favoriteId) => set((state) => ({ favorites: state.favorites.filter((f) => f.id !== favoriteId) })),
  addInspection: (inspection) => set((state) => ({ inspections: [inspection, ...state.inspections] })),
  updateLogistics: (logisticsId, updates) => set((state) => ({
    logistics: state.logistics.map((log) =>
      log.id === logisticsId ? { ...log, ...updates, updated_at: new Date().toISOString() } : log
    ),
  })),
}));
