'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/hooks/use-cart';
import { CheckoutSteps } from '@/components/checkout/CheckoutSteps';
import { BillingForm } from '@/components/checkout/BillingForm';
import { ShippingForm } from '@/components/checkout/ShippingForm';
import { PaymentSection } from '@/components/checkout/PaymentSection';
import { OrderSummary } from '@/components/checkout/OrderSummary';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Breadcrumb } from '@/components/catalog/Breadcrumb';
import { CheckoutFormData } from '@/lib/types';
import { toast } from 'sonner';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<CheckoutFormData>>({
    sameAsShipping: true,
  });

  const handleFieldChange = (field: keyof CheckoutFormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step < 3) setStep((s) => s + 1);
    else {
      // Mock order submission
      clearCart();
      toast.success('¡Pedido enviado con éxito! Nos contactaremos pronto.');
      router.push('/');
    }
  };

  if (cart.items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">No hay productos en el carrito</h1>
        <Button asChild className="bg-[#0d9488] hover:bg-[#0f766e] text-white">
          <Link href="/catalog">Ver Catálogo</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Breadcrumb items={[{ label: 'Carrito', href: '/cart' }, { label: 'Checkout' }]} />

      <h1 className="text-2xl font-bold text-foreground mt-6 mb-8">Finalizar compra</h1>

      <CheckoutSteps currentStep={step} />

      <div className="grid lg:grid-cols-5 gap-8">
        {/* Forms */}
        <div className="lg:col-span-3 space-y-6">
          <div className="rounded-xl border bg-card p-6">
            {step === 1 && (
              <BillingForm data={formData} onChange={(f, v) => handleFieldChange(f, v)} />
            )}
            {step === 2 && (
              <ShippingForm data={formData} onChange={(f, v) => handleFieldChange(f, v)} />
            )}
            {step === 3 && (
              <PaymentSection />
            )}
          </div>

          <div className="flex gap-3">
            {step > 1 && (
              <Button variant="outline" onClick={() => setStep((s) => s - 1)}>
                Atrás
              </Button>
            )}
            <Button
              onClick={handleNext}
              className="flex-1 bg-[#0d9488] hover:bg-[#0f766e] text-white font-semibold"
              size="lg"
            >
              {step === 3 ? 'Confirmar pedido' : 'Continuar'}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-2">
          <OrderSummary cart={cart} />
        </div>
      </div>
    </div>
  );
}
