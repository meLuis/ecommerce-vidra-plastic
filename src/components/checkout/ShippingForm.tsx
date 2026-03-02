import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CheckoutFormData } from '@/lib/types';
import { DEPARTMENTS } from '@/lib/constants';

interface ShippingFormProps {
  data: Partial<CheckoutFormData>;
  onChange: (field: keyof CheckoutFormData, value: string) => void;
}

export function ShippingForm({ data, onChange }: ShippingFormProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-foreground">Dirección de envío</h2>

      <div className="space-y-1.5">
        <Label htmlFor="address">Dirección *</Label>
        <Input
          id="address"
          value={data.address ?? ''}
          onChange={(e) => onChange('address', e.target.value)}
          placeholder="Av. Ejemplo 1234, Dpto. 5A"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="city">Ciudad / Distrito *</Label>
          <Input
            id="city"
            value={data.city ?? ''}
            onChange={(e) => onChange('city', e.target.value)}
            placeholder="Miraflores"
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="postalCode">Código postal</Label>
          <Input
            id="postalCode"
            value={data.postalCode ?? ''}
            onChange={(e) => onChange('postalCode', e.target.value)}
            placeholder="15074"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="department">Departamento *</Label>
        <Select value={data.department ?? ''} onValueChange={(v) => onChange('department', v)}>
          <SelectTrigger id="department">
            <SelectValue placeholder="Selecciona un departamento" />
          </SelectTrigger>
          <SelectContent>
            {DEPARTMENTS.map((d) => (
              <SelectItem key={d} value={d}>{d}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="notes">Notas adicionales</Label>
        <Input
          id="notes"
          value={data.notes ?? ''}
          onChange={(e) => onChange('notes', e.target.value)}
          placeholder="Instrucciones de entrega, referencias..."
        />
      </div>
    </div>
  );
}
