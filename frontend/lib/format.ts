export function formatPrice(value: number): string {
  if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`;
  if (value >= 100000) return `₹${(value / 100000).toFixed(2)} Lakh`;
  return `₹${value.toLocaleString("en-IN")}`;
}

export function formatKm(value: number): string {
  return `${value.toLocaleString("en-IN")} km`;
}
