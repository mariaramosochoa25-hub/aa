import { Bot } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { cn } from '@/lib/utils';

const AIToggle = ({ module }: { module: string }) => {
  const { aiEnabled, toggleAI } = useAppStore();
  const enabled = aiEnabled[module] ?? false;

  return (
    <button
      onClick={() => toggleAI(module)}
      className={cn(
        'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all',
        enabled
          ? 'gradient-primary text-primary-foreground glow-primary'
          : 'glass text-muted-foreground hover:text-foreground'
      )}
    >
      <Bot className="w-4 h-4" />
      {enabled ? 'IA Activa' : 'Activar IA'}
    </button>
  );
};

export default AIToggle;
