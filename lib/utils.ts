import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function phoneHref(phone: string) {
  return `tel:+91${phone.replace(/\D/g, "")}`;
}
