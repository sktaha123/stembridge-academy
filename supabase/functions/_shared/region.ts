// The one rule for which price list a family gets: rupees in India, dollars everywhere else.
// The country comes from the network edge (Cloudflare sets cf-ipcountry on every request, from the
// visitor's connection). Nothing the page sends can change it. Used by both `region` (what the page
// shows) and `razorpay-order` (what is charged), so the two always follow the same rule.
export type Currency = 'INR' | 'USD';

/** null when the country can't be read (missing, XX = unknown, T1 = Tor). Callers must not guess a price then. */
export function currencyFor(req: Request): Currency | null {
  const country = (req.headers.get('cf-ipcountry') ?? '').trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(country) || country === 'XX') return null;
  return country === 'IN' ? 'INR' : 'USD';
}
