import MainLayout from '@/components/layout/MainLayout';
import GlassCard from '@/components/GlassCard';
import { Settings, ChefHat } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

const ConfiguracionPage = () => {
  const { aiEnabled, toggleAI } = useAppStore();
  const modules = ['caja', 'cocina', 'almacen', 'ventas'];

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
            <Settings className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold">Configuración</h1>
            <p className="text-sm text-muted-foreground">Ajustes generales del restaurante</p>
          </div>
        </div>

        <GlassCard shimmer={false} className="p-6">
          <h2 className="font-display font-semibold mb-4 flex items-center gap-2">
            <ChefHat className="w-5 h-5 text-primary" /> Nombre del restaurante
          </h2>
          <input defaultValue="MiRest con IA" className="w-full px-4 py-3 rounded-xl bg-secondary border border-primary/10 text-foreground outline-none focus:border-primary/40" />
        </GlassCard>

        <GlassCard shimmer={false} className="p-6">
          <h2 className="font-display font-semibold mb-4">IA por módulo</h2>
          <div className="space-y-3">
            {modules.map(m => (
              <div key={m} className="flex items-center justify-between py-2">
                <span className="capitalize">{m}</span>
                <button
                  onClick={() => toggleAI(m)}
                  className={`relative w-12 h-6 rounded-full transition-colors ${aiEnabled[m] ? 'bg-primary' : 'bg-secondary'}`}
                >
                  <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-foreground transition-transform ${aiEnabled[m] ? 'left-6' : 'left-0.5'}`} />
                </button>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </MainLayout>
  );
};

export default ConfiguracionPage;
