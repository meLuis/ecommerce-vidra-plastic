'use client';

import Link from 'next/link';
import { Package2, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from './ThemeToggle';
import { MobileNav } from './MobileNav';
import { NAV_LINKS } from '@/lib/constants';
import { useCart } from '@/hooks/use-cart';
import { Badge } from '@/components/ui/badge';

export function Header() {
  const { cart } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 flex h-16 items-center gap-4">
        <MobileNav />

        <Link href="/" className="flex items-center gap-2 font-bold text-xl mr-6">
          <Package2 className="h-6 w-6 text-[#0d9488]" />
          <span className="text-[#1e3a5f] dark:text-white">Vidra Plastic</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1 flex-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium hover:bg-muted hover:text-foreground transition-colors text-muted-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 ml-auto">
          <ThemeToggle />
          <Button variant="ghost" size="icon" asChild className="relative">
            <Link href="/cart" aria-label={`Carrito, ${cart.itemCount} productos`}>
              <ShoppingCart className="h-5 w-5" />
              {cart.itemCount > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs rounded-full"
                >
                  {cart.itemCount}
                </Badge>
              )}
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
