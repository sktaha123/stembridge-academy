// Returns the visitor's country from Vercel's IP geolocation, used to show rupee or dollar prices.
export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({ country: req.headers['x-vercel-ip-country'] || null });
}
