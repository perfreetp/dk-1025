import { create } from 'zustand';
import { Source, Demand, Order, Logistics, Settlement, Review, PriceAlert, PriceTrend, MarketStats } from '../types';
import { mockSources, mockDemands, mockOrders, mockLogistics, mockSettlements, mockReviews, mockPriceAlerts, mockPriceTrends, mockMarketStats } from '../data/mockData';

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
}));
