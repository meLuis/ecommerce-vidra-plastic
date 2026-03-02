import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CheckoutFormData } from '@/lib/types';

interface BillingFormProps {
  data: Partial<CheckoutFormData>;
  onChange: (field: keyof CheckoutFormData, value: string) => void;
}

export function BillingForm({ data, onChange }: BillingFormProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-foreground">Datos de contacto</h2>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="firstName">Nombre *</Label>
          <Input
            id="firstName"
            value={data.firstName ?? ''}
            onChange={(e) => onChange('firstName', e.target.value)}
            placeholder="Juan"
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="lastName">Apellido *</Label>
          <Input
            id="lastName"
            value={data.lastName ?? ''}
            onChange={(e) => onChange('lastName', e.target.value)}
            placeholder="Pérez"
            required
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="email">Correo electrónico *</Label>
        <Input
          id="email"
          type="email"
          value={data.email ?? ''}
          onChange={(e) => onChange('email', e.target.value)}
          placeholder="juan@ejemplo.com"
          required
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="phone">Teléfono / Celular *</Label>
        <Input
          id="phone"
          type="tel"
          value={data.phone ?? ''}
          onChange={(e) => onChange('phone', e.target.value)}
          placeholder="+51 999 000 000"
          required
        />
      </div>
    </div>
  );
}
