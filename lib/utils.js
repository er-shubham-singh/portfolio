import { PROFILE } from "@/data/profile";

export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function getWhatsAppUrl(customMessage) {
  const message = encodeURIComponent(customMessage || PROFILE.whatsappMessage);
  return `https://wa.me/${PROFILE.whatsappNumber}?text=${message}`;
}
