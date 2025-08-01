// lib/utils.ts
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Otras utilidades que puedas necesitar
export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString();
}