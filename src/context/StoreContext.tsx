'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { MenuItem, Table, Order, Reservation, OrderItem, TableStatus, OrderStatus, ReservationStatus } from '@/lib/types';
import { INITIAL_MENU_ITEMS, INITIAL_TABLES, INITIAL_ORDERS, INITIAL_RESERVATIONS, formatRupiah } from '@/lib/initialData';

interface CartItem extends OrderItem {
  image?: string;
}

interface StoreContextType {
  // Menu
  menuItems: MenuItem[];
  toggleMenuAvailability: (id: string) => void;
  getMenuItemById: (id: string) => MenuItem | undefined;
  
  // Tables
  tables: Table[];
  getTableById: (id: string) => Table;
  updateTableStatus: (id: string, status: TableStatus) => void;
  
  // Orders
  orders: Order[];
  getOrderById: (id: string) => Order | undefined;
  createOrder: (orderData: Partial<Order>) => Order;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  deleteOrder: (id: string) => void;
  
  // Reservations
  reservations: Reservation[];
  getReservationById: (id: string) => Reservation | undefined;
  createReservation: (rsvData: Partial<Reservation>) => Reservation;
  updateReservationStatus: (id: string, status: ReservationStatus) => void;
  deleteReservation: (id: string) => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (dish: MenuItem, quantity?: number, note?: string) => void;
  updateCartQuantity: (id: string, quantity: number) => void;
  updateCartItemNote: (id: string, note: string) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  cartTax: number;
  cartTotal: number;

  // Utilities
  resetAllData: () => void;
  isHydrated: boolean;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [isHydrated, setIsHydrated] = useState(false);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);
  const [tables, setTables] = useState<Table[]>(INITIAL_TABLES);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [reservations, setReservations] = useState<Reservation[]>(INITIAL_RESERVATIONS);
  const [cart, setCart] = useState<CartItem[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const savedMenu = localStorage.getItem('lombok_menu_items');
      if (savedMenu) setMenuItems(JSON.parse(savedMenu));

      const savedTables = localStorage.getItem('lombok_tables');
      if (savedTables) setTables(JSON.parse(savedTables));

      const savedOrders = localStorage.getItem('lombok_orders');
      if (savedOrders) setOrders(JSON.parse(savedOrders));

      const savedRsv = localStorage.getItem('lombok_reservations');
      if (savedRsv) setReservations(JSON.parse(savedRsv));
    } catch (e) {
      console.warn('LocalStorage hydration fallback', e);
    }
    setIsHydrated(true);
  }, []);

  // Listen to storage events for cross-tab live updates
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (!e.key || !e.newValue) return;
      try {
        if (e.key === 'lombok_menu_items') setMenuItems(JSON.parse(e.newValue));
        if (e.key === 'lombok_tables') setTables(JSON.parse(e.newValue));
        if (e.key === 'lombok_orders') setOrders(JSON.parse(e.newValue));
        if (e.key === 'lombok_reservations') setReservations(JSON.parse(e.newValue));
      } catch (err) {
        console.error('Storage sync error', err);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Sync state helpers
  const saveToStorage = (key: string, data: any) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
      console.error('Error saving to storage', e);
    }
  };

  // 1. Menu methods
  const toggleMenuAvailability = (id: string) => {
    setMenuItems(prev => {
      const next = prev.map(m => m.id === id ? { ...m, isAvailable: !m.isAvailable } : m);
      saveToStorage('lombok_menu_items', next);
      return next;
    });
  };

  const getMenuItemById = (id: string) => {
    return menuItems.find(m => m.id === id);
  };

  // 2. Table methods
  const getTableById = (id: string): Table => {
    const cleanId = (id || '').toLowerCase().trim();
    return tables.find(t => 
      t.id.toLowerCase() === cleanId || 
      t.number.toLowerCase() === cleanId || 
      `meja-${t.number.toLowerCase()}` === cleanId
    ) || tables[0];
  };

  const updateTableStatus = (id: string, status: TableStatus) => {
    setTables(prev => {
      const next = prev.map(t => t.id === id ? { ...t, status } : t);
      saveToStorage('lombok_tables', next);
      return next;
    });
  };

  // 3. Order methods
  const getOrderById = (id: string) => {
    return orders.find(o => o.id === id);
  };

  const createOrder = (orderData: Partial<Order>): Order => {
    const now = new Date();
    const dateCode = now.getFullYear().toString() + String(now.getMonth() + 1).padStart(2, '0') + String(now.getDate()).padStart(2, '0');
    const orderId = orderData.id || `ORD-${dateCode}-${String(orders.length + 1).padStart(3, '0')}`;
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} WIB`;

    const newOrder: Order = {
      id: orderId,
      tableId: orderData.tableId || 'meja-01',
      tableName: orderData.tableName || 'Meja 01',
      customerName: orderData.customerName || 'Tamu Meja',
      customerPhone: orderData.customerPhone || '',
      orderTime: timeStr,
      timestamp: Date.now(),
      status: 'Menunggu',
      paymentStatus: 'Belum Bayar (Kasir)',
      notes: orderData.notes || '-',
      items: orderData.items || [],
      subtotal: orderData.subtotal || 0,
      tax: orderData.tax || 0,
      total: orderData.total || 0
    };

    setOrders(prev => {
      const next = [newOrder, ...prev];
      saveToStorage('lombok_orders', next);
      return next;
    });

    // Update table occupancy status
    if (newOrder.tableId) {
      setTables(prev => {
        const next = prev.map(t => t.id === newOrder.tableId ? { ...t, status: 'occupied' as TableStatus, currentOrder: newOrder.id } : t);
        saveToStorage('lombok_tables', next);
        return next;
      });
    }

    return newOrder;
  };

  const updateOrderStatus = (id: string, status: OrderStatus) => {
    setOrders(prev => {
      const next = prev.map(o => {
        if (o.id === id) {
          const updated: Order = { ...o, status };
          if (status === 'Selesai') {
            updated.paymentStatus = 'Lunas (Kasir)';
            // Free table if this order is finished
            if (o.tableId) {
              setTables(tPrev => {
                const tNext = tPrev.map(t => (t.id === o.tableId && t.currentOrder === id) ? { ...t, status: 'available' as TableStatus, currentOrder: null } : t);
                saveToStorage('lombok_tables', tNext);
                return tNext;
              });
            }
          }
          return updated;
        }
        return o;
      });
      saveToStorage('lombok_orders', next);
      return next;
    });
  };

  const deleteOrder = (id: string) => {
    setOrders(prev => {
      const next = prev.filter(o => o.id !== id);
      saveToStorage('lombok_orders', next);
      return next;
    });
  };

  // 4. Reservation methods
  const getReservationById = (id: string) => {
    return reservations.find(r => r.id === id);
  };

  const createReservation = (rsvData: Partial<Reservation>): Reservation => {
    const now = new Date();
    const monthDayCode = String(now.getMonth() + 1).padStart(2, '0') + String(now.getDate()).padStart(2, '0');
    const rsvId = rsvData.id || `RSV-${monthDayCode}-${String(reservations.length + 1).padStart(3, '0')}`;

    const newRsv: Reservation = {
      id: rsvId,
      name: rsvData.name || 'Tamu Reservasi',
      phone: rsvData.phone || '',
      date: rsvData.date || new Date().toISOString().split('T')[0],
      readableDate: rsvData.readableDate || 'Hari Ini',
      time: rsvData.time || '18:00',
      timeSlot: rsvData.timeSlot || '18:00 WIB',
      guests: Number(rsvData.guests || 4),
      area: rsvData.area || 'Area Indoor (AC)',
      event: rsvData.event || 'Makan Bersama',
      status: 'Menunggu',
      notes: rsvData.notes || '-',
      createdAt: Date.now()
    };

    setReservations(prev => {
      const next = [newRsv, ...prev];
      saveToStorage('lombok_reservations', next);
      return next;
    });

    return newRsv;
  };

  const updateReservationStatus = (id: string, status: ReservationStatus) => {
    setReservations(prev => {
      const next = prev.map(r => r.id === id ? { ...r, status } : r);
      saveToStorage('lombok_reservations', next);
      return next;
    });
  };

  const deleteReservation = (id: string) => {
    setReservations(prev => {
      const next = prev.filter(r => r.id !== id);
      saveToStorage('lombok_reservations', next);
      return next;
    });
  };

  // 5. Cart methods
  const addToCart = (dish: MenuItem, quantity: number = 1, note: string = '') => {
    if (!dish.isAvailable) return;
    setCart(prev => {
      const existing = prev.find(item => item.id === dish.id && (item.note || '') === note);
      if (existing) {
        return prev.map(item => item === existing ? { ...item, quantity: item.quantity + quantity } : item);
      }
      return [...prev, {
        id: dish.id,
        name: dish.name,
        price: dish.price,
        quantity,
        note,
        image: dish.image
      }];
    });
  };

  const updateCartQuantity = (id: string, quantity: number) => {
    setCart(prev => {
      if (quantity <= 0) return prev.filter(item => item.id !== id);
      return prev.map(item => item.id === id ? { ...item, quantity } : item);
    });
  };

  const updateCartItemNote = (id: string, note: string) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, note } : item));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartTax = Math.round(cartSubtotal * 0.1);
  const cartTotal = cartSubtotal + cartTax;

  // 6. Reset all data
  const resetAllData = () => {
    setMenuItems(INITIAL_MENU_ITEMS);
    setTables(INITIAL_TABLES);
    setOrders(INITIAL_ORDERS);
    setReservations(INITIAL_RESERVATIONS);
    setCart([]);
    localStorage.setItem('lombok_menu_items', JSON.stringify(INITIAL_MENU_ITEMS));
    localStorage.setItem('lombok_tables', JSON.stringify(INITIAL_TABLES));
    localStorage.setItem('lombok_orders', JSON.stringify(INITIAL_ORDERS));
    localStorage.setItem('lombok_reservations', JSON.stringify(INITIAL_RESERVATIONS));
  };

  return (
    <StoreContext.Provider value={{
      menuItems,
      toggleMenuAvailability,
      getMenuItemById,
      tables,
      getTableById,
      updateTableStatus,
      orders,
      getOrderById,
      createOrder,
      updateOrderStatus,
      deleteOrder,
      reservations,
      getReservationById,
      createReservation,
      updateReservationStatus,
      deleteReservation,
      cart,
      addToCart,
      updateCartQuantity,
      updateCartItemNote,
      removeFromCart,
      clearCart,
      cartCount,
      cartSubtotal,
      cartTax,
      cartTotal,
      resetAllData,
      isHydrated
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
