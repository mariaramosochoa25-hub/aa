import { useState, useEffect, useRef } from 'react';
import { ChefHat, Search, Check, X, Clock, Flame, UtensilsCrossed, Truck, Ban, Camera, Plus, Trash2 } from 'lucide-react';
import GlassCard from '@/components/GlassCard';
import AIToggle from '@/components/AIToggle';
import MainLayout from '@/components/layout/MainLayout';
import { useAppStore, KitchenOrder } from '@/store/useAppStore';
import { cn } from '@/lib/utils';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';

type TabFilter = 'preparing' | 'ready' | 'delivered' | 'rejected';

const tabConfig: { key: TabFilter; label: string; icon: React.ElementType }[] = [
  { key: 'preparing', label: 'Preparando', icon: Flame },
  { key: 'ready', label: 'Listos', icon: Check },
  { key: 'delivered', label: 'Entregados', icon: Truck },
  { key: 'rejected', label: 'Rechazados', icon: Ban },
];

const LiveTimer = ({ elapsed, total }: { elapsed: number; total: number }) => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const totalElapsedSec = elapsed * 60 + seconds;
  const totalSec = total * 60;
  const pct = Math.min((totalElapsedSec / totalSec) * 100, 100);
  const displayMin = Math.floor(totalElapsedSec / 60);
  const displaySec = totalElapsedSec % 60;
  const color = pct < 50 ? 'bg-green-500' : pct < 80 ? 'bg-yellow-500' : 'bg-red-500';
  const isUrgent = pct >= 80;

  return (
    <div className="w-full space-y-2">
      <div className="flex items-center justify-between">
        <span className={cn('text-3xl font-display font-black tabular-nums', isUrgent ? 'text-red-400' : 'text-foreground')}>
          {displayMin}:{String(displaySec).padStart(2, '0')}
        </span>
        <span className="text-sm text-muted-foreground">/ {total} min</span>
      </div>
      <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
        <div
          className={cn('h-full rounded-full transition-all duration-1000', color, isUrgent && 'animate-pulse-glow')}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};

const OrderCard = ({ order }: { order: KitchenOrder }) => {
  const { updateOrderStatus } = useAppStore();
  const [showReject, setShowReject] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const pct = (order.elapsedMin / order.totalMin) * 100;
  const isUrgent = pct >= 80;

  const handleReject = () => {
    updateOrderStatus(order.id, 'rejected', rejectReason || 'Rechazado por cocina');
    setShowReject(false);
    setRejectReason('');
  };

  return (
    <>
      <GlassCard className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-md bg-secondary text-xs font-medium">Mesa {order.table}</span>
            {isUrgent && order.status === 'preparing' && (
              <span className="px-2 py-0.5 rounded-md bg-red-500/20 text-red-400 text-xs font-semibold animate-pulse-glow">Urgente</span>
            )}
          </div>
        </div>

        {/* Image or placeholder */}
        <div className="w-full h-32 rounded-lg bg-secondary flex items-center justify-center overflow-hidden">
          {order.image ? (
            <img src={order.image} alt={order.dish} className="w-full h-full object-cover" />
          ) : (
            <div className="flex items-center gap-3">
              <button className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-muted/50 transition-colors text-muted-foreground hover:text-foreground">
                <Camera className="w-5 h-5" />
                <span className="text-[10px]">Imagen</span>
              </button>
              <button className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-muted/50 transition-colors text-muted-foreground hover:text-foreground">
                <Plus className="w-5 h-5" />
                <span className="text-[10px]">Platillo</span>
              </button>
              <button className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-muted/50 transition-colors text-red-400 hover:text-red-300">
                <Trash2 className="w-5 h-5" />
                <span className="text-[10px]">Eliminar</span>
              </button>
            </div>
          )}
        </div>

        <div>
          <p className="text-lg font-display font-bold text-foreground">{order.dish}</p>
          <p className="text-xs text-muted-foreground">Cantidad: {order.quantity}</p>
        </div>

        {order.status === 'preparing' && <LiveTimer elapsed={order.elapsedMin} total={order.totalMin} />}

        {order.status === 'rejected' && order.rejectReason && (
          <p className="text-xs text-red-400">Razón: {order.rejectReason}</p>
        )}

        {order.status === 'preparing' && (
          <div className="flex gap-2">
            <button
              onClick={() => updateOrderStatus(order.id, 'ready')}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg gradient-primary text-primary-foreground text-sm font-medium"
            >
              <Check className="w-4 h-4" /> Listo
            </button>
            <button
              onClick={() => setShowReject(true)}
              className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg glass text-muted-foreground text-sm font-medium hover:text-foreground"
            >
              <X className="w-4 h-4" /> Rechazar
            </button>
          </div>
        )}
      </GlassCard>

      {/* Reject reason modal */}
      <Dialog open={showReject} onOpenChange={setShowReject}>
        <DialogContent className="glass border-primary/20 bg-card">
          <DialogHeader><DialogTitle className="font-display">Rechazar Orden</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-muted-foreground">Razón (opcional)</label>
              <Textarea value={rejectReason} onChange={e => setRejectReason(e.target.value)} className="bg-secondary border-primary/10" placeholder="Motivo del rechazo..." />
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowReject(false)} className="flex-1 py-3 rounded-xl glass font-medium">Cancelar</button>
              <button onClick={handleReject} className="flex-1 py-3 rounded-xl bg-red-500/20 text-red-400 font-semibold">Rechazar</button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

const CocinaPage = () => {
  const { kitchenOrders, tickTimers } = useAppStore();
  const [activeTab, setActiveTab] = useState<TabFilter>('preparing');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const interval = setInterval(tickTimers, 60000);
    return () => clearInterval(interval);
  }, [tickTimers]);

  const filtered = kitchenOrders.filter(o => {
    if (o.status !== activeTab) return false;
    if (search) {
      const s = search.toLowerCase();
      return o.dish.toLowerCase().includes(s) || `mesa ${o.table}`.includes(s);
    }
    return true;
  });

  const counts = {
    preparing: kitchenOrders.filter(o => o.status === 'preparing').length,
    ready: kitchenOrders.filter(o => o.status === 'ready').length,
    delivered: kitchenOrders.filter(o => o.status === 'delivered').length,
    rejected: kitchenOrders.filter(o => o.status === 'rejected').length,
  };

  const activeTables = new Set(kitchenOrders.filter(o => o.status === 'preparing').map(o => o.table)).size;
  const avgTime = kitchenOrders.filter(o => o.status === 'preparing').length > 0
    ? Math.round(kitchenOrders.filter(o => o.status === 'preparing').reduce((s, o) => s + o.totalMin, 0) / kitchenOrders.filter(o => o.status === 'preparing').length)
    : 0;
  const urgent = kitchenOrders.filter(o => o.status === 'preparing' && (o.elapsedMin / o.totalMin) >= 0.8).length;

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
              <ChefHat className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-display font-bold text-foreground">Cocina</h1>
              <p className="text-sm text-muted-foreground">Gestiona el estado de preparación de forma rápida y clara.</p>
            </div>
          </div>
          <AIToggle module="cocina" />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Mesas activas', value: activeTables, icon: UtensilsCrossed },
            { label: 'Tiempo promedio', value: `${avgTime} min`, icon: Clock },
            { label: 'Urgentes', value: urgent, icon: Flame },
            { label: 'Entregados hoy', value: counts.delivered, icon: Truck },
          ].map(s => (
            <GlassCard key={s.label} className="p-4 flex items-center gap-3">
              <s.icon className="w-5 h-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">{s.label}</p>
                <p className="text-lg font-display font-bold">{s.value}</p>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar por mesa, producto o nota..."
            className="w-full pl-11 pr-4 py-3 rounded-xl glass bg-transparent text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/40 transition-colors"
          />
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {tabConfig.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                'flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all',
                activeTab === tab.key
                  ? 'gradient-primary text-primary-foreground'
                  : 'glass text-muted-foreground hover:text-foreground'
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label} {counts[tab.key]}
            </button>
          ))}
        </div>

        {/* Orders Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(order => (
            <OrderCard key={order.id} order={order} />
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-12 text-muted-foreground">
              No hay órdenes en esta categoría
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
};

export default CocinaPage;
