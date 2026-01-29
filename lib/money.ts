
export const TAX_RATE = 0.16;

export const priceLessTax = (amount: number): number => {
  return Math.round(amount * (1 - TAX_RATE));
};

export const formatKES = (amount: number): string => {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};
