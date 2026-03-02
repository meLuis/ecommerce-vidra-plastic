import Link from 'next/link';
import { Package2, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#1e3a5f] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <Package2 className="h-6 w-6 text-[#0d9488]" />
            <span className="font-bold text-lg">Vidra Plastic</span>
          </div>
          <p className="text-blue-100 text-sm leading-relaxed">
            Especialistas en envases de vidrio y plástico de alta calidad para industria, cosmética y alimentación.
          </p>
        </div>

        {/* Productos */}
        <div>
          <h3 className="font-semibold mb-4 text-white">Productos</h3>
          <ul className="space-y-2 text-sm text-blue-100">
            <li><Link href="/catalog?category=frascos-pet" className="hover:text-white transition-colors">Frascos PET</Link></li>
            <li><Link href="/catalog?category=pisetas" className="hover:text-white transition-colors">Pisetas</Link></li>
            <li><Link href="/catalog?category=galoneras" className="hover:text-white transition-colors">Galoneras</Link></li>
            <li><Link href="/catalog?category=frascos-goteros-vidrio" className="hover:text-white transition-colors">Goteros de Vidrio</Link></li>
            <li><Link href="/catalog?category=envases-vidrio" className="hover:text-white transition-colors">Envases de Vidrio</Link></li>
            <li><Link href="/catalog?category=tapas-accesorios" className="hover:text-white transition-colors">Tapas y Accesorios</Link></li>
          </ul>
        </div>

        {/* Empresa */}
        <div>
          <h3 className="font-semibold mb-4 text-white">Empresa</h3>
          <ul className="space-y-2 text-sm text-blue-100">
            <li><Link href="/" className="hover:text-white transition-colors">Inicio</Link></li>
            <li><Link href="/catalog" className="hover:text-white transition-colors">Catálogo</Link></li>
            <li><a href="#" className="hover:text-white transition-colors">Nosotros</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contacto</a></li>
          </ul>
        </div>

        {/* Contacto */}
        <div>
          <h3 className="font-semibold mb-4 text-white">Contacto</h3>
          <ul className="space-y-3 text-sm text-blue-100">
            <li className="flex items-start gap-2">
              <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-[#0d9488]" />
              <span>Av. Industrial 1234, Lima, Perú</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-[#0d9488]" />
              <a href="tel:+51999000000" className="hover:text-white transition-colors">+51 999 000 000</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-[#0d9488]" />
              <a href="mailto:ventas@vidraplastic.com" className="hover:text-white transition-colors">ventas@vidraplastic.com</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-blue-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-blue-200">
          <p>© {new Date().getFullYear()} Vidra Plastic S.A.C.S. Todos los derechos reservados.</p>
          <p>Diseñado en Lima, Perú</p>
        </div>
      </div>
    </footer>
  );
}
