import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Package } from 'lucide-react';

export function HeroBanner() {
  return (
    <section className="relative w-full overflow-hidden bg-[#1e3a5f] min-h-[480px] md:min-h-[560px] flex items-center">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1e3a5f] via-[#1e3a5f]/90 to-[#0d9488]/30" />

      <div className="relative max-w-7xl mx-auto px-4 py-20 w-full">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-[#0d9488]/20 text-[#0d9488] text-sm font-medium px-3 py-1.5 rounded-full mb-6 border border-[#0d9488]/30">
            <Package className="h-3.5 w-3.5" />
            Frascos PET · Vidrio · HDPE
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Envases de calidad
            <span className="text-[#0d9488] block">para tu negocio</span>
          </h1>

          <p className="text-blue-100 text-lg md:text-xl mb-8 leading-relaxed max-w-xl">
            Frascos PET, pisetas, galoneras y envases de vidrio al por mayor y menor.
            Envíos a toda Lima en 24–48 horas.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button
              asChild
              size="lg"
              className="bg-[#0d9488] hover:bg-[#0f766e] text-white font-semibold px-8"
            >
              <Link href="/catalog">
                Ver Catálogo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10 bg-transparent"
            >
              <Link href="/catalog?category=frascos-pet">Frascos PET</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 mt-12">
            {[
              { value: '200+', label: 'Productos' },
              { value: '20+', label: 'Años de experiencia' },
              { value: '1000+', label: 'Clientes satisfechos' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-[#0d9488]">{stat.value}</div>
                <div className="text-blue-100 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
