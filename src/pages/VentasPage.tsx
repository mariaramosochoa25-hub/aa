import MainLayout from '@/components/layout/MainLayout';
import GlassCard from '@/components/GlassCard';
import AIToggle from '@/components/AIToggle';
import { useAppStore } from '@/store/useAppStore';
import { BarChart3, TrendingUp, DollarSign, ShoppingBag, UtensilsCrossed } from 'lucide-react';

const VentasPage = () => {
  const { cashRegister, kitchenOrders } = useAppStore();
  const totalIncome = cashRegister.transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const deliveredCount = kitchenOrders.filter(o => o.status === 'delivered').length;

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-display font-bold">Ventas</h1>
              <p className="text-sm text-muted-foreground">Análisis de ventas y rendimiento</p>
            </div>
          </div>
          <AIToggle module="ventas" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <GlassCard className="p-5">
            <DollarSign className="w-6 h-6 text-green-400 mb-2" />
            <p className="text-2xl font-display font-bold text-green-400">S/{totalIncome.toFixed(2)}</p>
            <p className="text-sm text-muted-foreground">Ingresos del día</p>
          </GlassCard>
          <GlassCard className="p-5">
            <ShoppingBag className="w-6 h-6 text-primary mb-2" />
            <p className="text-2xl font-display font-bold">{deliveredCount}</p>
            <p className="text-sm text-muted-foreground">Platos vendidos</p>
          </GlassCard>
          <GlassCard className="p-5">
            <TrendingUp className="w-6 h-6 text-yellow-400 mb-2" />
            <p className="text-2xl font-display font-bold">{deliveredCount > 0 ? `S/${(totalIncome / deliveredCount).toFixed(2)}` : 'S/0.00'}</p>
            <p className="text-sm text-muted-foreground">Ticket promedio</p>
          </GlassCard>
        </div>
        <GlassCard shimmer={false} className="p-8 text-center">
          <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground">Gráficos de ventas se generarán con más datos</p>
        </GlassCard>
      </div>
    </MainLayout>
  );
};

export default VentasPage;
