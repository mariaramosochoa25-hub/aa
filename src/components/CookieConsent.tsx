import { useState, useEffect } from 'react';
import { Cookie } from 'lucide-react';

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const choice = localStorage.getItem('cookies_accepted');
    if (choice === null) setVisible(true);
  }, []);

  const handleChoice = (accepted: boolean) => {
    localStorage.setItem('cookies_accepted', String(accepted));
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] p-4 animate-fade-in">
      <div className="max-w-2xl mx-auto glass p-6 space-y-4">
        <div className="flex items-start gap-3">
          <Cookie className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
          <p className="text-sm text-muted-foreground leading-relaxed">
            Usamos cookies para mejorar el rendimiento, habilitar caché offline y rastrear analíticas de uso. Por favor acepta para continuar con la mejor experiencia.
          </p>
        </div>
        <div className="flex gap-3 justify-end">
          <button
            onClick={() => handleChoice(false)}
            className="px-5 py-2.5 rounded-xl glass text-muted-foreground text-sm font-medium hover:text-foreground transition-colors"
          >
            Rechazar
          </button>
          <button
            onClick={() => handleChoice(true)}
            className="px-5 py-2.5 rounded-xl gradient-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Aceptar Cookies
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
