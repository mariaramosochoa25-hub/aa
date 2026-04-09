import MainLayout from '@/components/layout/MainLayout';
import GlassCard from '@/components/GlassCard';
import { FileText } from 'lucide-react';

const FacturacionPage = () => {
  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
            <FileText className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold">Facturación</h1>
            <p className="text-sm text-muted-foreground">Gestión de boletas y facturas</p>
          </div>
        </div>
        <GlassCard shimmer={false} className="p-8 text-center">
          <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground">Módulo de facturación conectado con mesas y caja</p>
        </GlassCard>
      </div>
    </MainLayout>
  );
};

export default FacturacionPage;
