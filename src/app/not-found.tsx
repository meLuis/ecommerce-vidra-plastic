import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Package2, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <Package2 className="h-16 w-16 text-[#0d9488] mb-6" />
      <h1 className="text-6xl font-bold text-[#1e3a5f] dark:text-white mb-4">404</h1>
      <h2 className="text-xl font-semibold text-foreground mb-2">Página no encontrada</h2>
      <p className="text-muted-foreground mb-8 max-w-md">
        La página que buscas no existe o fue movida. Regresa al inicio o explora nuestro catálogo.
      </p>
      <div className="flex gap-4">
        <Button asChild variant="outline">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Ir al inicio
          </Link>
        </Button>
        <Button asChild className="bg-[#0d9488] hover:bg-[#0f766e] text-white">
          <Link href="/catalog">Ver Catálogo</Link>
        </Button>
      </div>
    </div>
  );
}
