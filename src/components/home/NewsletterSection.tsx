'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    toast.success('¡Suscripción exitosa! Te mantendremos informado.');
  };

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#0d9488]/10 mb-4">
          <Mail className="h-6 w-6 text-[#0d9488]" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
          Recibe nuestras novedades
        </h2>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          Entérate de nuevos productos, promociones exclusivas y consejos para tu negocio.
        </p>

        {submitted ? (
          <div className="flex items-center justify-center gap-2 text-[#0d9488] font-medium">
            <CheckCircle className="h-5 w-5" />
            <span>¡Gracias por suscribirte!</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1"
            />
            <Button
              type="submit"
              className="bg-[#0d9488] hover:bg-[#0f766e] text-white"
            >
              Suscribirme
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
