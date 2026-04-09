import MainLayout from '@/components/layout/MainLayout';
import GlassCard from '@/components/GlassCard';
import AIToggle from '@/components/AIToggle';
import { useAppStore } from '@/store/useAppStore';
import { Package, AlertTriangle } from 'lucide-react';

const AlmacenPage = () => {
  const { products } = useAppStore();
  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
              <Package className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-display font-bold">Almacén</h1>
              <p className="text-sm text-muted-foreground">Gestión de inventario e insumos</p>
            </div>
          </div>
          <AIToggle module="almacen" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map(p => (
            <GlassCard key={p.id} className="p-5">
              <div className="flex items-center justify-between mb-2">
                <p className="font-semibold">{p.name}</p>
                {p.stock < 10 && <AlertTriangle className="w-4 h-4 text-yellow-400" />}
              </div>
              <p className="text-sm text-muted-foreground">{p.category}</p>
              <div className="flex items-center justify-between mt-3">
                <span className="text-xs text-muted-foreground">Stock</span>
                <span className={`font-bold ${p.stock < 10 ? 'text-red-400' : 'text-green-400'}`}>{p.stock}</span>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export default AlmacenPage;
