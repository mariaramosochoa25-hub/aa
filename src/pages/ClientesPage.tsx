import MainLayout from '@/components/layout/MainLayout';
import GlassCard from '@/components/GlassCard';
import { Users } from 'lucide-react';

const ClientesPage = () => {
  const clients = [
    { id: '1', name: 'Juan Pérez', visits: 12, lastVisit: '2026-04-08' },
    { id: '2', name: 'Ana García', visits: 8, lastVisit: '2026-04-07' },
    { id: '3', name: 'Luis Torres', visits: 5, lastVisit: '2026-04-05' },
  ];

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
            <Users className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold">Clientes</h1>
            <p className="text-sm text-muted-foreground">Perfiles y preferencias de clientes</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {clients.map(c => (
            <GlassCard key={c.id} className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                <Users className="w-5 h-5 text-muted-foreground" />
              </div>
              <div>
                <p className="font-semibold">{c.name}</p>
                <p className="text-xs text-muted-foreground">{c.visits} visitas · Última: {c.lastVisit}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export default ClientesPage;
