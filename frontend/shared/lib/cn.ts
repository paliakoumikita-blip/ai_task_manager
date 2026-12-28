import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Собирает классы из строк, массивов и условий с помощью clsx.
 * tailwind-merge устраняет конфликты утилит Tailwind, поэтому переданный
 * последним className может переопределить базовые стили компонента.
 * Например, cn("px-4 py-2", false && "hidden", "px-6") вернёт "py-2 px-6".
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
