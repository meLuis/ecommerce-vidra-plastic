'use client';

import { useState } from 'react';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { CreditCard, Banknote, Smartphone } from 'lucide-react';

const PAYMENT_METHODS = [
  { id: 'transfer', label: 'Transferencia bancaria', icon: Banknote },
  { id: 'card', label: 'Tarjeta de crédito/débito', icon: CreditCard },
  { id: 'yape', label: 'Yape / Plin', icon: Smartphone },
];

export function PaymentSection() {
  const [selected, setSelected] = useState('transfer');

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-foreground">Método de pago</h2>

      <div className="space-y-3">
        {PAYMENT_METHODS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setSelected(id)}
            className={cn(
              'w-full flex items-center gap-3 p-4 rounded-xl border text-left transition-all',
              selected === id
                ? 'border-[#0d9488] bg-[#0d9488]/5 ring-1 ring-[#0d9488]'
                : 'border-border hover:border-muted-foreground/40'
            )}
          >
            <div className={cn(
              'w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors',
              selected === id ? 'border-[#0d9488]' : 'border-muted-foreground/40'
            )}>
              {selected === id && <div className="w-2.5 h-2.5 rounded-full bg-[#0d9488]" />}
            </div>
            <Icon className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">{label}</span>
          </button>
        ))}
      </div>

      {selected === 'transfer' && (
        <div className="rounded-lg bg-muted/50 p-4 text-sm text-muted-foreground space-y-1">
          <p className="font-medium text-foreground">Datos bancarios:</p>
          <p>BCP – Cuenta Corriente Soles</p>
          <p>Nro: 123-456-789-0-12</p>
          <p>CCI: 002-123-00456789012-13</p>
          <p>A nombre de: Vidra Plastic S.A.C.S.</p>
        </div>
      )}
    </div>
  );
}
