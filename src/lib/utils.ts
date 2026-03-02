import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number): string {
  return `S/. ${price.toFixed(2)}`;
}

export function formatPriceCompact(price: number): string {
  return `S/.${price.toFixed(2)}`;
}
