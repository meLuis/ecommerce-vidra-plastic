import { Truck, Phone } from 'lucide-react';

export function AnnouncementBar() {
  return (
    <div className="bg-[#1e3a5f] text-white text-xs py-2">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-2">
          <Truck className="h-3.5 w-3.5 shrink-0" />
          <span>Envíos a toda Lima · Despacho en 24–48 h</span>
        </div>
        <div className="flex items-center gap-2">
          <Phone className="h-3.5 w-3.5 shrink-0" />
          <span>Ventas al por mayor: <strong>+51 999 000 000</strong></span>
        </div>
      </div>
    </div>
  );
}
