import { useState, useRef } from 'react';
import { Wallet, ArrowDownCircle, ArrowUpCircle, Coins, Plus, Minus, Lock, Users, Trophy, Edit, UserPlus, Trash2, Camera, X } from 'lucide-react';
import GlassCard from '@/components/GlassCard';
import AIToggle from '@/components/AIToggle';
import MainLayout from '@/components/layout/MainLayout';
import { useAppStore } from '@/store/useAppStore';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const MEDAL_COLORS = ['#FF6600', '#C0C0C0', '#CD7F32'];

const CajaPage = () => {
  const { cashRegister, addTransaction, closeCashRegister, waiters, addWaiter, removeWaiter, updateWaiter } = useAppStore();
  const [showIncome, setShowIncome] = useState(false);
  const [showExpense, setShowExpense] = useState(false);
  const [showClose, setShowClose] = useState(false);
  const [showEditWaiters, setShowEditWaiters] = useState(false);
  const [showAddWaiter, setShowAddWaiter] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const [editingWaiter, setEditingWaiter] = useState<string | null>(null);
  const [formAmount, setFormAmount] = useState('');
  const [formConcept, setFormConcept] = useState('');
  const [formNote, setFormNote] = useState('');
  const [newWaiterName, setNewWaiterName] = useState('');
  const [editName, setEditName] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadingFor, setUploadingFor] = useState<string | null>(null);

  const totalIncome = cashRegister.transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = cashRegister.transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const currentCash = cashRegister.initialCash + totalIncome - totalExpense;

  const handleSubmitTransaction = (type: 'income' | 'expense') => {
    if (!formAmount || !formConcept) return;
    addTransaction({ type, amount: parseFloat(formAmount), concept: formConcept, note: formNote || undefined });
    setFormAmount(''); setFormConcept(''); setFormNote('');
    setShowIncome(false); setShowExpense(false);
  };

  const handleAddWaiter = () => {
    if (!newWaiterName.trim()) return;
    addWaiter(newWaiterName.trim());
    setNewWaiterName('');
    setShowAddWaiter(false);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !uploadingFor) return;
    const reader = new FileReader();
    reader.onload = () => {
      updateWaiter(uploadingFor, { photo: reader.result as string });
      setUploadingFor(null);
    };
    reader.readAsDataURL(file);
  };

  const handleSaveEdit = (id: string) => {
    if (editName.trim()) updateWaiter(id, { name: editName.trim() });
    setEditingWaiter(null);
  };

  const sorted = [...waiters].sort((a, b) => b.products - a.products);

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
              <Wallet className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-display font-bold text-foreground">Caja</h1>
                <span className={`px-3 py-0.5 rounded-full text-xs font-semibold ${cashRegister.isOpen ? 'bg-green-500/20 text-green-400 glow-success' : 'bg-red-500/20 text-red-400 glow-danger'}`}>
                  {cashRegister.isOpen ? 'Abierta' : 'Cerrada'}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Controla ingresos, egresos y el efectivo de la jornada.</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <AIToggle module="caja" />
            {cashRegister.openedAt && (
              <span className="text-xs text-muted-foreground">
                Abierta: {cashRegister.openedAt.toLocaleString('es-PE')}
              </span>
            )}
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <GlassCard className="p-5">
            <div className="flex items-center gap-3 mb-2">
              <ArrowDownCircle className="w-6 h-6 text-green-400" />
              <span className="text-sm text-muted-foreground">Ingresos</span>
            </div>
            <p className="text-2xl font-display font-bold text-green-400">S/ {totalIncome.toFixed(2)}</p>
          </GlassCard>
          <GlassCard className="p-5">
            <div className="flex items-center gap-3 mb-2">
              <ArrowUpCircle className="w-6 h-6 text-red-400" />
              <span className="text-sm text-muted-foreground">Egresos</span>
            </div>
            <p className="text-2xl font-display font-bold text-red-400">S/ {totalExpense.toFixed(2)}</p>
          </GlassCard>
          <GlassCard className="p-5">
            <div className="flex items-center gap-3 mb-2">
              <Coins className="w-6 h-6 text-primary" />
              <span className="text-sm text-muted-foreground">Efectivo actual</span>
            </div>
            <p className="text-2xl font-display font-bold gradient-primary-text">S/ {currentCash.toFixed(2)}</p>
          </GlassCard>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3">
          <button onClick={() => setShowIncome(true)} className="flex items-center gap-2 px-5 py-2.5 rounded-xl gradient-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity">
            <Plus className="w-4 h-4" /> Registrar Ingreso
          </button>
          <button onClick={() => setShowExpense(true)} className="flex items-center gap-2 px-5 py-2.5 rounded-xl glass text-foreground font-medium text-sm hover:border-primary/40 transition-colors">
            <Minus className="w-4 h-4" /> Registrar Egreso
          </button>
          <button onClick={() => setShowClose(true)} className="flex items-center gap-2 px-5 py-2.5 rounded-xl glass text-foreground font-medium text-sm ml-auto hover:border-red-500/40 transition-colors">
            <Lock className="w-4 h-4" /> Cerrar Caja
          </button>
        </div>

        {/* Waiters */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-display font-semibold">Meseros</h2>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setShowAddWaiter(true)} className="flex items-center gap-1.5 text-sm text-primary hover:underline">
                <UserPlus className="w-4 h-4" /> Agregar
              </button>
              <button onClick={() => setShowEditWaiters(true)} className="flex items-center gap-1.5 text-sm text-primary hover:underline">
                <Edit className="w-4 h-4" /> Editar
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {waiters.map(w => (
              <GlassCard key={w.id} className="p-5 flex flex-col items-center text-center relative group">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-3 overflow-hidden">
                    {w.photo ? (
                      <img src={w.photo} alt={w.name} className="w-full h-full object-cover" />
                    ) : (
                      <Users className="w-7 h-7 text-muted-foreground" />
                    )}
                  </div>
                  <button
                    onClick={() => { setUploadingFor(w.id); fileInputRef.current?.click(); }}
                    className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full gradient-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Camera className="w-3.5 h-3.5 text-primary-foreground" />
                  </button>
                </div>
                <p className="font-semibold text-foreground">{w.name}</p>
                <p className="text-xs text-muted-foreground">{w.tables.length > 0 ? `Mesa ${w.tables.join(', ')}` : 'Sin mesa'}</p>
                <span className="mt-2 px-3 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                  {w.products} productos
                </span>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Hidden file input */}
        <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />

        {/* Medal Ranking */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-display font-semibold">Ranking del día</h2>
          </div>
          <div className="space-y-3">
            {sorted.map((w, i) => (
              <GlassCard key={w.id} className="p-4 flex items-center gap-4" style={i < 3 ? { borderLeftWidth: 3, borderLeftColor: MEDAL_COLORS[i] } : undefined}>
                <span className="text-2xl font-display font-black min-w-[2.5rem] text-center" style={i < 3 ? { color: MEDAL_COLORS[i] } : undefined}>
                  {i + 1}
                </span>
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center overflow-hidden flex-shrink-0">
                  {w.photo ? (
                    <img src={w.photo} alt={w.name} className="w-full h-full object-cover" />
                  ) : (
                    <Users className="w-5 h-5 text-muted-foreground" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-foreground truncate">{w.name}</p>
                </div>
                <div className="flex gap-6 text-sm">
                  <div className="text-center">
                    <p className="text-muted-foreground text-xs">Mesas</p>
                    <p className="font-bold">{w.tables.length}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-muted-foreground text-xs">Productos</p>
                    <p className="font-bold text-primary">{w.products}</p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>

      {/* Income Modal */}
      <Dialog open={showIncome} onOpenChange={setShowIncome}>
        <DialogContent className="glass border-primary/20 bg-card">
          <DialogHeader><DialogTitle className="font-display">Registrar Ingreso</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-muted-foreground">Monto (S/)</label>
              <Input type="number" value={formAmount} onChange={e => setFormAmount(e.target.value)} className="bg-secondary border-primary/10" placeholder="0.00" />
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Concepto</label>
              <Input value={formConcept} onChange={e => setFormConcept(e.target.value)} className="bg-secondary border-primary/10" placeholder="Venta de comida" />
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Nota (opcional)</label>
              <Textarea value={formNote} onChange={e => setFormNote(e.target.value)} className="bg-secondary border-primary/10" />
            </div>
            <button onClick={() => handleSubmitTransaction('income')} className="w-full py-3 rounded-xl gradient-primary text-primary-foreground font-semibold">
              Registrar Ingreso
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Expense Modal */}
      <Dialog open={showExpense} onOpenChange={setShowExpense}>
        <DialogContent className="glass border-primary/20 bg-card">
          <DialogHeader><DialogTitle className="font-display">Registrar Egreso</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-muted-foreground">Monto (S/)</label>
              <Input type="number" value={formAmount} onChange={e => setFormAmount(e.target.value)} className="bg-secondary border-primary/10" placeholder="0.00" />
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Concepto</label>
              <Input value={formConcept} onChange={e => setFormConcept(e.target.value)} className="bg-secondary border-primary/10" placeholder="Compra de insumos" />
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Nota (opcional)</label>
              <Textarea value={formNote} onChange={e => setFormNote(e.target.value)} className="bg-secondary border-primary/10" />
            </div>
            <button onClick={() => handleSubmitTransaction('expense')} className="w-full py-3 rounded-xl gradient-primary text-primary-foreground font-semibold">
              Registrar Egreso
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Close Cash Register Modal */}
      <Dialog open={showClose} onOpenChange={setShowClose}>
        <DialogContent className="glass border-primary/20 bg-card">
          <DialogHeader><DialogTitle className="font-display flex items-center gap-2"><Lock className="w-5 h-5" /> Cerrar Caja</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <GlassCard shimmer={false} className="p-4 space-y-2">
              <div className="flex justify-between"><span className="text-muted-foreground">Ingresos</span><span className="text-green-400 font-semibold">S/ {totalIncome.toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Egresos</span><span className="text-red-400 font-semibold">S/ {totalExpense.toFixed(2)}</span></div>
              <div className="border-t border-primary/10 pt-2 flex justify-between"><span className="font-semibold">Efectivo Final</span><span className="font-bold gradient-primary-text text-lg">S/ {currentCash.toFixed(2)}</span></div>
            </GlassCard>
            <div className="flex gap-3">
              <button onClick={() => setShowClose(false)} className="flex-1 py-3 rounded-xl glass font-medium">Cancelar</button>
              <button onClick={() => { closeCashRegister(); setShowClose(false); }} className="flex-1 py-3 rounded-xl gradient-primary text-primary-foreground font-semibold">Confirmar Cierre</button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add Waiter Modal */}
      <Dialog open={showAddWaiter} onOpenChange={setShowAddWaiter}>
        <DialogContent className="glass border-primary/20 bg-card">
          <DialogHeader><DialogTitle className="font-display">Agregar Mesero</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-muted-foreground">Nombre</label>
              <Input value={newWaiterName} onChange={e => setNewWaiterName(e.target.value)} className="bg-secondary border-primary/10" placeholder="Nombre del mesero" />
            </div>
            <button onClick={handleAddWaiter} className="w-full py-3 rounded-xl gradient-primary text-primary-foreground font-semibold">
              Agregar Mesero
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Waiters Modal */}
      <Dialog open={showEditWaiters} onOpenChange={setShowEditWaiters}>
        <DialogContent className="glass border-primary/20 bg-card max-w-2xl">
          <DialogHeader><DialogTitle className="font-display">Administrar Meseros</DialogTitle></DialogHeader>
          <div className="space-y-4 max-h-[60vh] overflow-y-auto">
            {waiters.map(w => (
              <GlassCard key={w.id} shimmer={false} className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center overflow-hidden flex-shrink-0">
                    {w.photo ? (
                      <img src={w.photo} alt={w.name} className="w-full h-full object-cover" />
                    ) : (
                      <Users className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                  {editingWaiter === w.id ? (
                    <div className="flex-1 flex gap-2">
                      <Input value={editName} onChange={e => setEditName(e.target.value)} className="bg-secondary border-primary/10" />
                      <button onClick={() => handleSaveEdit(w.id)} className="px-3 py-1.5 rounded-lg gradient-primary text-primary-foreground text-sm font-medium">Guardar</button>
                      <button onClick={() => setEditingWaiter(null)} className="px-3 py-1.5 rounded-lg glass text-sm">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <span className="font-semibold flex-1">{w.name}</span>
                      <button onClick={() => { setEditingWaiter(w.id); setEditName(w.name); }} className="p-2 rounded-lg glass text-muted-foreground hover:text-foreground">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => { setUploadingFor(w.id); fileInputRef.current?.click(); }}
                        className="p-2 rounded-lg glass text-muted-foreground hover:text-foreground"
                      >
                        <Camera className="w-4 h-4" />
                      </button>
                      {showDeleteConfirm === w.id ? (
                        <div className="flex gap-1">
                          <button onClick={() => { removeWaiter(w.id); setShowDeleteConfirm(null); }} className="px-3 py-1.5 rounded-lg bg-red-500/20 text-red-400 text-xs font-medium">Confirmar</button>
                          <button onClick={() => setShowDeleteConfirm(null)} className="px-3 py-1.5 rounded-lg glass text-xs">No</button>
                        </div>
                      ) : (
                        <button onClick={() => setShowDeleteConfirm(w.id)} className="p-2 rounded-lg glass text-red-400 hover:text-red-300">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </>
                  )}
                </div>
              </GlassCard>
            ))}
          </div>
          <button onClick={() => setShowEditWaiters(false)} className="w-full py-3 rounded-xl gradient-primary text-primary-foreground font-semibold mt-4">
            Cerrar
          </button>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
};

export default CajaPage;
