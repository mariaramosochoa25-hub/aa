import { Home, TrendingUp, UtensilsCrossed, Coins, ChefHat, Users } from 'lucide-react';
import GlassCard from '@/components/GlassCard';
import MainLayout from '@/components/layout/MainLayout';
import { useAppStore } from '@/store/useAppStore';

const Index = () => {
  const { cashRegister, kitchenOrders, waiters, tables } = useAppStore();
  const totalIncome = cashRegister.transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const preparingCount = kitchenOrders.filter(o => o.status === 'preparing').length;
  const occupiedTables = tables.filter(t => t.status === 'occupied').length;

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
            <Home className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold">Dashboard</h1>
            <p className="text-sm text-muted-foreground">Resumen general del restaurante</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Ingresos hoy', value: `S/ ${totalIncome.toFixed(2)}`, icon: Coins, color: 'text-green-400' },
            { label: 'Órdenes en cocina', value: preparingCount, icon: ChefHat, color: 'text-primary' },
            { label: 'Mesas ocupadas', value: `${occupiedTables}/${tables.length}`, icon: UtensilsCrossed, color: 'text-yellow-400' },
            { label: 'Meseros activos', value: waiters.length, icon: Users, color: 'text-blue-400' },
          ].map(card => (
            <GlassCard key={card.label} className="p-5">
              <div className="flex items-center justify-between mb-3">
                <card.icon className={`w-6 h-6 ${card.color}`} />
                <TrendingUp className="w-4 h-4 text-muted-foreground" />
              </div>
              <p className="text-2xl font-display font-bold">{card.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{card.label}</p>
            </GlassCard>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h2 className="text-lg font-display font-semibold mb-4">Últimas transacciones</h2>
            <GlassCard shimmer={false} className="divide-y divide-primary/5">
              {cashRegister.transactions.slice(-5).reverse().map(t => (
                <div key={t.id} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">{t.concept}</p>
                    <p className="text-xs text-muted-foreground">{t.timestamp.toLocaleTimeString('es-PE')}</p>
                  </div>
                  <span className={`font-semibold ${t.type === 'income' ? 'text-green-400' : 'text-red-400'}`}>
                    {t.type === 'income' ? '+' : '-'}S/{t.amount.toFixed(2)}
                  </span>
                </div>
              ))}
              {cashRegister.transactions.length === 0 && (
                <div className="p-8 text-center text-muted-foreground">Sin transacciones</div>
              )}
            </GlassCard>
          </div>

          <div>
            <h2 className="text-lg font-display font-semibold mb-4">Órdenes en preparación</h2>
            <GlassCard shimmer={false} className="divide-y divide-primary/5">
              {kitchenOrders.filter(o => o.status === 'preparing').slice(0, 5).map(o => (
                <div key={o.id} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">{o.dish}</p>
                    <p className="text-xs text-muted-foreground">Mesa {o.table} · Cant: {o.quantity}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{o.elapsedMin}/{o.totalMin} min</span>
                </div>
              ))}
            </GlassCard>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Index;
