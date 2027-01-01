// Returns the visitor's country from Vercel's IP geolocation, used to show rupee or dollar prices.
// With GEO_SECRET set, it also returns a short-lived signed token so the payment server can check
// that rupee (India) prices are only paid from India.
import { createHmac } from 'node:crypto';

export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const country = req.headers['x-vercel-ip-country'] || null;
  const secret = process.env.GEO_SECRET;
  let token = null;
  if (secret && country) {
    const exp = Math.floor(Date.now() / 1000) + 6 * 3600;
    const payload = `${country}.${exp}`;
    token = `${payload}.${createHmac('sha256', secret).update(payload).digest('hex')}`;
  }
  res.status(200).json({ country, token });
}
