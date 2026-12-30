export function formatCurrency(amount: number, currency: 'LKR' = 'LKR'): string {
  const formatted = new Intl.NumberFormat('en-LK', {
    maximumFractionDigits: 0,
  }).format(amount);
  return `${currency} ${formatted}`;
}

export function calculateProgressPercentage(received: number, target: number): number {
  if (target <= 0) return 0;
  return Math.min(100, Math.round((received / target) * 100));
}
