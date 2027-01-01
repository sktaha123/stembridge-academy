import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { Batch, Enrolment, Payment, Student } from '../lib/db';
import { useAuth } from '../auth/AuthProvider';

/** The signed-in parent's students, enrolments, payments and the batches they touch. */
export function useFamily() {
  const { session } = useAuth();
  const [students, setStudents] = useState<Student[]>([]);
  const [enrolments, setEnrolments] = useState<Enrolment[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [batches, setBatches] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(async () => {
    if (!session) return;
    const uid = session.user.id;
    const [s, e, p, b] = await Promise.all([
      supabase.from('students').select('*').eq('parent_id', uid).order('created_at'),
      supabase.from('enrolments').select('*').eq('parent_id', uid).order('created_at', { ascending: false }),
      supabase.from('payments').select('*').eq('parent_id', uid).order('created_at', { ascending: false }),
      supabase.from('batches').select('*').order('sort'),
    ]);
    setStudents((s.data as Student[]) ?? []);
    setEnrolments((e.data as Enrolment[]) ?? []);
    setPayments((p.data as Payment[]) ?? []);
    setBatches((b.data as Batch[]) ?? []);
    setLoading(false);
  }, [session]);

  useEffect(() => { void reload(); }, [reload]);
  return { students, enrolments, payments, batches, loading, reload };
}
