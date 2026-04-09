import MainLayout from '@/components/layout/MainLayout';
import GlassCard from '@/components/GlassCard';
import { useAppStore } from '@/store/useAppStore';
import { UtensilsCrossed } from 'lucide-react';
import { cn } from '@/lib/utils';

const MesasPage = () => {
  const { tables } = useAppStore();
  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
            <UtensilsCrossed className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold">Mesas</h1>
            <p className="text-sm text-muted-foreground">Estado de las mesas en tiempo real</p>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {tables.map(t => (
            <GlassCard key={t.id} className={cn('p-6 text-center cursor-pointer', t.status === 'occupied' && 'border-primary/40')}>
              <p className="text-2xl font-display font-bold mb-1">{t.id}</p>
              <p className="text-sm text-muted-foreground mb-3">{t.label}</p>
              <span className={cn(
                'px-3 py-1 rounded-full text-xs font-semibold',
                t.status === 'free' ? 'bg-green-500/20 text-green-400' : t.status === 'occupied' ? 'bg-primary/20 text-primary' : 'bg-yellow-500/20 text-yellow-400'
              )}>
                {t.status === 'free' ? 'Libre' : t.status === 'occupied' ? 'Ocupada' : 'Reservada'}
              </span>
            </GlassCard>
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export default MesasPage;
