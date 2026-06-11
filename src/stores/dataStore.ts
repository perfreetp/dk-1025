import { create } from 'zustand';
import { Source, Demand, Order, Logistics, Settlement, Review, PriceAlert, PriceTrend, MarketStats, Inquiry, Quote, OutboundReservation, Favorite, Inspection, User } from '../types';
import { mockSources, mockDemands, mockOrders, mockLogistics, mockSettlements, mockReviews, mockPriceAlerts, mockPriceTrends, mockMarketStats, mockInquiries, mockQuotes, mockOutboundReservations, mockFavorites, mockUsers } from '../data/mockData';

const STORAGE_KEY = 'garlic-market-data';

const loadFromStorage = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        inquiries: parsed.inquiries || mockInquiries,
        quotes: parsed.quotes || mockQuotes,
        reservations: parsed.reservations || mockOutboundReservations,
        favorites: parsed.favorites || mockFavorites,
        priceAlerts: parsed.priceAlerts || mockPriceAlerts,
        inspections: parsed.inspections || [],
        orders: parsed.orders || mockOrders,
        logistics: parsed.logistics || mockLogistics,
        userInfo: parsed.userInfo || { name: mockUsers[0].name, company: mockUsers[0].company, phone: mockUsers[0].phone, email: mockUsers[0].email || '' },
      };
    }
  } catch (e) {
    console.error('Failed to load from storage:', e);
  }
  return null;
};

const saveToStorage = (data: Partial<DataStore>) => {
  try {
    const toSave = {
      inquiries: data.inquiries,
      quotes: data.quotes,
      reservations: data.reservations,
      favorites: data.favorites,
      priceAlerts: data.priceAlerts,
      inspections: data.inspections,
      orders: data.orders,
      logistics: data.logistics,
      userInfo: data.userInfo,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch (e) {
    console.error('Failed to save to storage:', e);
  }
};

const storedData = loadFromStorage();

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
  userInfo: { name: string; company: string; phone: string; email: string };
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
  removePriceAlert: (alertId: string) => void;
  addInquiry: (inquiry: Inquiry) => void;
  addQuote: (quote: Quote) => void;
  updateQuoteStatus: (quoteId: string, status: Quote['status']) => void;
  confirmQuoteToOrder: (quote: Quote) => Order;
  addReservation: (reservation: OutboundReservation) => void;
  addLogistics: (logistics: Logistics) => void;
  addFavorite: (favorite: Favorite) => void;
  removeFavorite: (favoriteId: string) => void;
  addInspection: (inspection: Inspection) => void;
  updateLogistics: (logisticsId: string, updates: Partial<Logistics>) => void;
  updateUserInfo: (info: { name: string; company: string; phone: string; email: string }) => void;
}

export const useDataStore = create<DataStore>((set, get) => ({
  sources: mockSources,
  demands: mockDemands,
  orders: storedData?.orders || mockOrders,
  logistics: storedData?.logistics || mockLogistics,
  settlements: mockSettlements,
  reviews: mockReviews,
  priceAlerts: storedData?.priceAlerts || mockPriceAlerts,
  priceTrends: mockPriceTrends,
  marketStats: mockMarketStats,
  inquiries: storedData?.inquiries || mockInquiries,
  quotes: storedData?.quotes || mockQuotes,
  reservations: storedData?.reservations || mockOutboundReservations,
  favorites: storedData?.favorites || mockFavorites,
  inspections: storedData?.inspections || [],
  userInfo: storedData?.userInfo || { name: mockUsers[0].name, company: mockUsers[0].company, phone: mockUsers[0].phone, email: mockUsers[0].email || '' },
  setSources: (sources) => set({ sources }),
  setDemands: (demands) => set({ demands }),
  setOrders: (orders) => {
    set({ orders });
    saveToStorage({ orders });
  },
  addSource: (source) => set((state) => ({ sources: [source, ...state.sources] })),
  addDemand: (demand) => set((state) => ({ demands: [demand, ...state.demands] })),
  addOrder: (order) => {
    set((state) => {
      const newOrders = [order, ...state.orders];
      saveToStorage({ orders: newOrders });
      return { orders: newOrders };
    });
  },
  updateOrderStatus: (orderId, status) => {
    set((state) => {
      const newOrders = state.orders.map((order) =>
        order.id === orderId ? { ...order, status, updated_at: new Date().toISOString() } : order
      );
      saveToStorage({ orders: newOrders });
      return { orders: newOrders };
    });
  },
  addReview: (review) => set((state) => ({ reviews: [review, ...state.reviews] })),
  addPriceAlert: (alert) => {
    set((state) => {
      const newAlerts = [alert, ...state.priceAlerts];
      saveToStorage({ priceAlerts: newAlerts });
      return { priceAlerts: newAlerts };
    });
  },
  togglePriceAlert: (alertId) => {
    set((state) => {
      const newAlerts = state.priceAlerts.map((alert) =>
        alert.id === alertId ? { ...alert, enabled: !alert.enabled } : alert
      );
      saveToStorage({ priceAlerts: newAlerts });
      return { priceAlerts: newAlerts };
    });
  },
  removePriceAlert: (alertId) => {
    set((state) => {
      const newAlerts = state.priceAlerts.filter((alert) => alert.id !== alertId);
      saveToStorage({ priceAlerts: newAlerts });
      return { priceAlerts: newAlerts };
    });
  },
  addInquiry: (inquiry) => {
    set((state) => {
      const newInquiries = [inquiry, ...state.inquiries];
      saveToStorage({ inquiries: newInquiries });
      return { inquiries: newInquiries };
    });
  },
  addQuote: (quote) => {
    set((state) => {
      const newQuotes = [quote, ...state.quotes];
      saveToStorage({ quotes: newQuotes });
      return { quotes: newQuotes };
    });
  },
  updateQuoteStatus: (quoteId, status) => {
    set((state) => {
      const newQuotes = state.quotes.map((quote) =>
        quote.id === quoteId ? { ...quote, status } : quote
      );
      saveToStorage({ quotes: newQuotes });
      return { quotes: newQuotes };
    });
  },
  confirmQuoteToOrder: (quote) => {
    const seller = mockUsers.find(u => u.id === quote.seller_id) || mockUsers[0];
    const buyer = mockUsers.find(u => u.id === 'user-1') || mockUsers[1];
    const source = mockSources.find(s => s.user_id === quote.seller_id);
    
    const order: Order = {
      id: `order-${Date.now()}`,
      source_id: source?.id || `source-${Date.now()}`,
      buyer_id: 'user-1',
      seller_id: quote.seller_id,
      quantity: quote.quantity,
      price: quote.price,
      total_amount: quote.price * quote.quantity,
      status: 'pending',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      buyer,
      seller,
      source: source ? { ...source, spec: quote.demand?.spec || source.spec } : undefined,
    };
    
    get().addOrder(order);
    get().updateQuoteStatus(quote.id, 'accepted');
    
    return order;
  },
  addReservation: (reservation) => {
    set((state) => {
      const newReservations = [reservation, ...state.reservations];
      saveToStorage({ reservations: newReservations });
      return { reservations: newReservations };
    });
  },
  addLogistics: (logistics) => {
    set((state) => {
      const newLogistics = [logistics, ...state.logistics];
      saveToStorage({ logistics: newLogistics });
      return { logistics: newLogistics };
    });
  },
  addFavorite: (favorite) => {
    set((state) => {
      const newFavorites = [favorite, ...state.favorites];
      saveToStorage({ favorites: newFavorites });
      return { favorites: newFavorites };
    });
  },
  removeFavorite: (favoriteId) => {
    set((state) => {
      const newFavorites = state.favorites.filter((f) => f.id !== favoriteId);
      saveToStorage({ favorites: newFavorites });
      return { favorites: newFavorites };
    });
  },
  addInspection: (inspection) => {
    set((state) => {
      const newInspections = [inspection, ...state.inspections];
      saveToStorage({ inspections: newInspections });
      return { inspections: newInspections };
    });
  },
  updateLogistics: (logisticsId, updates) => {
    set((state) => {
      const newLogistics = state.logistics.map((log) =>
        log.id === logisticsId ? { ...log, ...updates, updated_at: new Date().toISOString() } : log
      );
      saveToStorage({ logistics: newLogistics });
      return { logistics: newLogistics };
    });
  },
  updateUserInfo: (info) => {
    set({ userInfo: info });
    saveToStorage({ userInfo: info });
  },
}));