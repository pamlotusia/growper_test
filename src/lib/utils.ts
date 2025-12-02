import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function calculateCTR(clicks: number, impressions: number): number {
  return (clicks / impressions) * 100;
}

export function calculateCPM(cost: number, impressions: number): number {
  return (cost / impressions) * 1000;
}

export function calculateCPL(cost: number, leads: number): number {
  if (leads === 0) return 0;
  return cost / leads;
}
