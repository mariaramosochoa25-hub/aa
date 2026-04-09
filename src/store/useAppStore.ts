import { create } from 'zustand';

export interface Waiter {
  id: string;
  name: string;
  photo: string | null;
  tables: number[];
  products: number;
}

export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  concept: string;
  note?: string;
  timestamp: Date;
}

export interface KitchenOrder {
  id: string;
  dish: string;
  image: string | null;
  table: number;
  quantity: number;
  elapsedMin: number;
  totalMin: number;
  status: 'preparing' | 'ready' | 'delivered' | 'rejected';
  waiter?: string;
  rejectReason?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string | null;
  stock: number;
}

export interface TableData {
  id: number;
  label: string;
  status: 'free' | 'occupied' | 'reserved';
  waiter?: string;
  orders: string[];
}

interface CashRegister {
  isOpen: boolean;
  openedAt: Date | null;
  initialCash: number;
  transactions: Transaction[];
}

interface AppState {
  // Cash Register
  cashRegister: CashRegister;
  openCashRegister: (initialCash: number) => void;
  closeCashRegister: () => void;
  addTransaction: (t: Omit<Transaction, 'id' | 'timestamp'>) => void;

  // Waiters
  waiters: Waiter[];
  addWaiter: (name: string) => void;
  removeWaiter: (id: string) => void;
  updateWaiter: (id: string, data: Partial<Waiter>) => void;
  assignTable: (waiterId: string, table: number) => void;

  // Kitchen
  kitchenOrders: KitchenOrder[];
  updateOrderStatus: (id: string, status: KitchenOrder['status'], reason?: string) => void;
  tickTimers: () => void;

  // Products
  products: Product[];

  // Tables
  tables: TableData[];

  // AI toggles
  aiEnabled: Record<string, boolean>;
  toggleAI: (module: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  cashRegister: {
    isOpen: true,
    openedAt: new Date(),
    initialCash: 1000,
    transactions: [
      { id: '1', type: 'income', amount: 500, concept: 'Venta del día', timestamp: new Date() },
    ],
  },
  openCashRegister: (initialCash) =>
    set((s) => ({
      cashRegister: { ...s.cashRegister, isOpen: true, openedAt: new Date(), initialCash, transactions: [] },
    })),
  closeCashRegister: () =>
    set((s) => ({ cashRegister: { ...s.cashRegister, isOpen: false } })),
  addTransaction: (t) =>
    set((s) => ({
      cashRegister: {
        ...s.cashRegister,
        transactions: [...s.cashRegister.transactions, { ...t, id: crypto.randomUUID(), timestamp: new Date() }],
      },
    })),

  waiters: [
    { id: '1', name: 'Carlos', photo: null, tables: [1], products: 0 },
    { id: '2', name: 'Maria', photo: null, tables: [2], products: 0 },
    { id: '3', name: 'Pedro', photo: null, tables: [3], products: 0 },
  ],
  addWaiter: (name) =>
    set((s) => ({ waiters: [...s.waiters, { id: crypto.randomUUID(), name, photo: null, tables: [], products: 0 }] })),
  removeWaiter: (id) =>
    set((s) => ({ waiters: s.waiters.filter((w) => w.id !== id) })),
  updateWaiter: (id, data) =>
    set((s) => ({ waiters: s.waiters.map((w) => (w.id === id ? { ...w, ...data } : w)) })),
  assignTable: (waiterId, table) =>
    set((s) => ({
      waiters: s.waiters.map((w) =>
        w.id === waiterId ? { ...w, tables: [...new Set([...w.tables, table])] } : w
      ),
    })),

  kitchenOrders: [
    { id: 'k1', dish: 'Lomo Saltado', image: null, table: 1, quantity: 1, elapsedMin: 12, totalMin: 20, status: 'preparing' },
    { id: 'k2', dish: 'Pollo a la Brasa', image: null, table: 4, quantity: 2, elapsedMin: 11, totalMin: 22, status: 'preparing' },
    { id: 'k3', dish: 'Chaufa Especial', image: null, table: 6, quantity: 2, elapsedMin: 9, totalMin: 18, status: 'preparing' },
    { id: 'k4', dish: 'Tallarín Saltado', image: null, table: 8, quantity: 1, elapsedMin: 7, totalMin: 16, status: 'preparing' },
    { id: 'k5', dish: 'Ceviche Clásico', image: null, table: 3, quantity: 2, elapsedMin: 5, totalMin: 15, status: 'preparing' },
    { id: 'k6', dish: 'Arroz con Mariscos', image: null, table: 5, quantity: 1, elapsedMin: 20, totalMin: 20, status: 'ready' },
    { id: 'k7', dish: 'Causa Limeña', image: null, table: 2, quantity: 1, elapsedMin: 15, totalMin: 15, status: 'delivered' },
    { id: 'k8', dish: 'Anticuchos', image: null, table: 7, quantity: 2, elapsedMin: 10, totalMin: 12, status: 'rejected', rejectReason: 'Sin insumos' },
  ],
  updateOrderStatus: (id, status, reason) =>
    set((s) => ({
      kitchenOrders: s.kitchenOrders.map((o) =>
        o.id === id ? { ...o, status, ...(reason ? { rejectReason: reason } : {}) } : o
      ),
    })),
  tickTimers: () =>
    set((s) => ({
      kitchenOrders: s.kitchenOrders.map((o) =>
        o.status === 'preparing' ? { ...o, elapsedMin: o.elapsedMin + 1 } : o
      ),
    })),

  products: [
    { id: 'p1', name: 'Lomo Saltado', price: 35, category: 'Platos Fuertes', image: null, stock: 20 },
    { id: 'p2', name: 'Pollo a la Brasa', price: 45, category: 'Platos Fuertes', image: null, stock: 15 },
    { id: 'p3', name: 'Ceviche Clásico', price: 30, category: 'Entradas', image: null, stock: 25 },
    { id: 'p4', name: 'Chaufa Especial', price: 28, category: 'Platos Fuertes', image: null, stock: 18 },
    { id: 'p5', name: 'Inca Kola', price: 5, category: 'Bebidas', image: null, stock: 50 },
  ],

  tables: Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    label: `Mesa ${i + 1}`,
    status: ([1, 3, 4, 5, 6, 8] as number[]).includes(i + 1) ? 'occupied' as const : 'free' as const,
    orders: [],
  })),

  aiEnabled: {},
  toggleAI: (module) =>
    set((s) => ({ aiEnabled: { ...s.aiEnabled, [module]: !s.aiEnabled[module] } })),
}));
