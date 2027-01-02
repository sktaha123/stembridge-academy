// Row types for the portal tables (see supabase/migrations).
export type Student = { id: string; parent_id: string; full_name: string; grade: string; school_board: string | null; city: string | null; country: string | null; created_at: string };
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
  subjects: string[];
  max_subjects: number;
  price_inr: number[] | null;
  price_usd: number[] | null;
  /** Original price before a discount, shown struck through. Payment always uses price_inr / price_usd. */
  list_price_inr: number | null;
  list_price_usd: number | null;
  unit_inr: string;
  unit_usd: string;
  note_inr: string | null;
  note_usd: string | null;
  india_only: boolean;
  enquiry_only: boolean;
  durations: number[];
  program_months: number | null;
  pathway: boolean;
  pathway_months: number | null;
  classes_per_subject: number | null;
  subject_seats: Record<string, number>;
  registration_open: boolean;
  sort: number;
};
export type Enrolment = { id: string; parent_id: string; student_id: string; batch_id: string; status: 'pending' | 'paid' | 'cancelled' | 'refunded'; amount_inr: number; currency: Cur; subjects: string[]; months: number; pathway: boolean; phase1: string[]; phase2: string[]; created_at: string; paid_at: string | null };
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
  personalized: 'Personalised 1:1',
  'competitive-exams': 'Competitive Exams',
  'academic-counselling': 'Academic Counselling',
};

export const inr = (n: number | null | undefined) =>
  n == null ? '—' : new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: Number.isInteger(Number(n)) ? 0 : 2, maximumFractionDigits: 2 }).format(Number(n));
export type Cur = 'INR' | 'USD';
/** Formats an amount in the given currency (rupees for India, dollars elsewhere). */
export const money = (n: number | null | undefined, c: Cur = 'INR') =>
  n == null ? '—' : c === 'USD' ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: Number.isInteger(Number(n)) ? 0 : 2, maximumFractionDigits: 2 }).format(Number(n)) : inr(n);
export const day = (d: string | null | undefined) =>
  d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
export const dateTime = (d: string) =>
  new Date(d).toLocaleString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
