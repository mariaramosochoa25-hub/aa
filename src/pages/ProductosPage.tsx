import MainLayout from '@/components/layout/MainLayout';
import GlassCard from '@/components/GlassCard';
import { useAppStore } from '@/store/useAppStore';
import { ShoppingBag } from 'lucide-react';

const ProductosPage = () => {
  const { products } = useAppStore();
  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
            <ShoppingBag className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold">Productos</h1>
            <p className="text-sm text-muted-foreground">Catálogo de platos y bebidas</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map(p => (
            <GlassCard key={p.id} className="p-5">
              <div className="w-full h-32 rounded-lg bg-secondary mb-3 flex items-center justify-center overflow-hidden">
                {p.image ? <img src={p.image} alt={p.name} className="w-full h-full object-cover" /> : <ShoppingBag className="w-8 h-8 text-muted-foreground" />}
              </div>
              <p className="font-semibold">{p.name}</p>
              <p className="text-xs text-muted-foreground">{p.category}</p>
              <p className="text-lg font-display font-bold gradient-primary-text mt-2">S/{p.price.toFixed(2)}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export default ProductosPage;
