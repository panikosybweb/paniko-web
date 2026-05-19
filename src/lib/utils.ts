import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function getWhatsAppLink(message?: string): string {
  const number = "573209639322";
  const encoded = encodeURIComponent(
    message || "Hola Paniko! Quiero hacer un pedido 🍗"
  );
  return `https://wa.me/${number}?text=${encoded}`;
}
