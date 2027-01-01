// Row types for the portal tables (see supabase/migrations).
export type Student = { id: string; parent_id: string; full_name: string; grade: string; school_board: string | null; created_at: string };
export type Batch = {
  id: string;
  program_slug: string;
  name: string;
  audience: string | null;
  schedule: string | null;
  start_date: string | null;
  seats: number | null;
  fee_inr: number | null;
  fee_usd: number | null;
  fee_note: string | null;
  registration_open: boolean;
  sort: number;
};
export type Enrolment = { id: string; parent_id: string; student_id: string; batch_id: string; status: 'pending' | 'paid' | 'cancelled' | 'refunded'; amount_inr: number; currency: Cur; created_at: string; paid_at: string | null };
export type Payment = {
  id: string;
  enrolment_id: string;
  parent_id: string;
  razorpay_order_id: string;
  razorpay_payment_id: string | null;
  amount_inr: number;
  currency: Cur;
  status: 'created' | 'paid' | 'failed' | 'refunded';
  method: string | null;
  receipt_no: string | null;
  created_at: string;
  paid_at: string | null;
};
export type ClassSession = { id: string; batch_id: string; subject: string; title: string | null; starts_at: string; duration_min: number; join_url: string | null };
export type ProgressReport = { id: string; student_id: string; batch_id: string | null; month: number; subject: string; score: number | null; feedback: string | null; created_at: string };
export type Material = { id: string; batch_id: string | null; title: string; url: string; note: string | null; created_at: string };
export type Announcement = { id: string; batch_id: string | null; title: string; body: string; created_at: string; emailed_at?: string | null; emailed_count?: number | null };
export type Enquiry = {
  id: string;
  created_at: string;
  kind: string;
  name: string;
  email: string;
  phone: string | null;
  country: string | null;
  program: string | null;
  message: string | null;
  details: Record<string, string | string[]>;
  status: 'new' | 'open' | 'waiting' | 'closed';
  user_id: string | null;
  admin_note: string | null;
};
export type EnquiryMessage = { id: string; enquiry_id: string; sender: 'admin' | 'parent'; author_id: string; body: string; created_at: string };

export const PROGRAM_NAMES: Record<string, string> = {
  foundation: 'Foundation Program',
  advanced: 'Advanced Program',
  personalized: 'Personalized 1:1',
  'competitive-exams': 'Competitive Exams',
  'academic-counselling': 'Academic Counselling',
};

export const inr = (n: number | null | undefined) =>
  n == null ? '—' : new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(Number(n));
export type Cur = 'INR' | 'USD';
/** Formats an amount in the given currency (rupees for India, dollars elsewhere). */
export const money = (n: number | null | undefined, c: Cur = 'INR') =>
  n == null ? '—' : c === 'USD' ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }).format(Number(n)) : inr(n);
/** India pays in rupees, everyone else in dollars. Account details come first; the device time zone is the fallback. */
export function regionCurrency(phone?: string | null, location?: string | null): Cur {
  const ph = (phone ?? '').replace(/[\s()-]/g, '');
  if (ph.startsWith('+')) return ph.startsWith('+91') ? 'INR' : 'USD';
  if (/^\d{10}$/.test(ph) || /^91\d{10}$/.test(ph)) return 'INR';
  if (/india/i.test(location ?? '')) return 'INR';
  try { return /^Asia\/(Kolkata|Calcutta)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone) ? 'INR' : 'USD'; } catch { return 'INR'; }
}
export const feeFor = (b: { fee_inr: number | null; fee_usd: number | null } | undefined, c: Cur) => (b ? (c === 'USD' ? b.fee_usd : b.fee_inr) : null);
export const day = (d: string | null | undefined) =>
  d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
export const dateTime = (d: string) =>
  new Date(d).toLocaleString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
