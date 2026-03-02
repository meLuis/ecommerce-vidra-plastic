import Link from 'next/link';
import { ArrowRight, Truck, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function PromoSection() {
  return (
    <section className="py-16 max-w-7xl mx-auto px-4">
      <div className="grid md:grid-cols-2 gap-6">
        {/* Compras al por mayor */}
        <div className="rounded-2xl bg-[#1e3a5f] text-white p-8 flex flex-col justify-between min-h-[200px] relative overflow-hidden">
          <div className="absolute top-4 right-4 opacity-20">
            <Users className="h-24 w-24" />
          </div>
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 text-xs px-3 py-1.5 rounded-full mb-4">
              <Users className="h-3 w-3" /> Mayoristas
            </div>
            <h3 className="text-xl md:text-2xl font-bold mb-2">Compras al por mayor</h3>
            <p className="text-blue-100 text-sm leading-relaxed max-w-xs">
              Precios preferenciales para empresas, distribuidores y emprendedores con pedidos desde 100 unidades.
            </p>
          </div>
          <Button
            asChild
            variant="outline"
            size="sm"
            className="self-start mt-6 border-white text-white hover:bg-white/10 bg-transparent"
          >
            <Link href="/catalog">
              Consultar precios <ArrowRight className="ml-2 h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>

        {/* Envíos a Lima */}
        <div className="rounded-2xl bg-[#0d9488] text-white p-8 flex flex-col justify-between min-h-[200px] relative overflow-hidden">
          <div className="absolute top-4 right-4 opacity-20">
            <Truck className="h-24 w-24" />
          </div>
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 text-xs px-3 py-1.5 rounded-full mb-4">
              <Truck className="h-3 w-3" /> Envíos
            </div>
            <h3 className="text-xl md:text-2xl font-bold mb-2">Envíos a toda Lima</h3>
            <p className="text-teal-50 text-sm leading-relaxed max-w-xs">
              Despacho en 24–48 horas a todos los distritos de Lima Metropolitana. Coordinamos entregas a provincia.
            </p>
          </div>
          <Button
            asChild
            variant="outline"
            size="sm"
            className="self-start mt-6 border-white text-white hover:bg-white/10 bg-transparent"
          >
            <Link href="/catalog">
              Ver catálogo <ArrowRight className="ml-2 h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
