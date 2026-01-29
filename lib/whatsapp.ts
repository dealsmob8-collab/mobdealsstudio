
import { CartItem } from '../types';
import { formatKES, priceLessTax } from './money';

export const generateWhatsAppLink = (items: CartItem[], subtotal: number): string => {
  const PHONE_NUMBER = '254701499849';
  
  let message = `*NEW ORDER FROM MOBDEALS*\n\n`;
  
  items.forEach((item) => {
    message += `• ${item.name} × ${item.quantity} — ${formatKES(priceLessTax(item.sale_price_kes) * item.quantity)}\n`;
  });
  
  message += `\n*Subtotal:* ${formatKES(subtotal)}\n`;
  message += `\n*Location (Nairobi/Other):* ____`;
  message += `\n*Preferred delivery:* 2hr Nairobi / Next-day / Remote 48h`;
  message += `\n*Payment:* M-Pesa / COD (Nairobi only)`;
  
  return `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
};
