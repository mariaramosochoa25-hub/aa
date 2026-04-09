import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  Home, Wallet, FileText, UtensilsCrossed, ChefHat,
  BarChart3, Package, ShoppingBag, Users, Settings,
  Menu, X, ChevronLeft
} from 'lucide-react';
import { cn } from '@/lib/utils';

const menuItems = [
  { label: 'MENÚ PRINCIPAL', items: [
    { name: 'Inicio', icon: Home, path: '/' },
    { name: 'Caja', icon: Wallet, path: '/caja' },
    { name: 'Facturación', icon: FileText, path: '/facturacion' },
    { name: 'Mesas', icon: UtensilsCrossed, path: '/mesas' },
    { name: 'Cocina', icon: ChefHat, path: '/cocina' },
    { name: 'Ventas', icon: BarChart3, path: '/ventas' },
  ]},
  { label: 'OPERACIONES', items: [
    { name: 'Almacén', icon: Package, path: '/almacen' },
  ]},
  { label: 'GESTIÓN', items: [
    { name: 'Productos', icon: ShoppingBag, path: '/productos' },
    { name: 'Clientes', icon: Users, path: '/clientes' },
  ]},
  { label: 'ADMINISTRACIÓN', items: [
    { name: 'Configuración', icon: Settings, path: '/configuracion' },
  ]},
];

const Sidebar = () => {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed top-4 left-4 z-50 lg:hidden p-2 rounded-lg glass"
      >
        <Menu className="w-5 h-5 text-primary" />
      </button>

      {/* Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/60 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed top-0 left-0 h-full z-50 flex flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300',
          collapsed ? 'w-16' : 'w-60',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Header */}
        <div className="flex items-center gap-3 p-4 border-b border-sidebar-border">
          <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
            <ChefHat className="w-5 h-5 text-primary-foreground" />
          </div>
          {!collapsed && (
            <span className="font-display font-bold text-foreground text-lg truncate">
              MiRest con IA
            </span>
          )}
          <button onClick={() => setMobileOpen(false)} className="ml-auto lg:hidden">
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="ml-auto hidden lg:block text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft className={cn('w-4 h-4 transition-transform', collapsed && 'rotate-180')} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 space-y-6">
          {menuItems.map((group) => (
            <div key={group.label}>
              {!collapsed && (
                <p className="px-4 mb-2 text-[10px] font-semibold tracking-widest text-muted-foreground uppercase">
                  {group.label}
                </p>
              )}
              <div className="space-y-0.5 px-2">
                {group.items.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all',
                        isActive
                          ? 'bg-primary/10 text-primary border-l-2 border-primary'
                          : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                      )}
                    >
                      <item.icon className={cn('w-5 h-5 flex-shrink-0', isActive && 'text-primary')} />
                      {!collapsed && <span>{item.name}</span>}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
