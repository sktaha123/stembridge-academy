-- Indexes on foreign keys Supabase flagged, so joins and cascades stay fast as data grows.
create index if not exists announcements_batch_id_idx on public.announcements (batch_id);
create index if not exists enquiry_messages_author_id_idx on public.enquiry_messages (author_id);
create index if not exists enrolments_student_id_idx on public.enrolments (student_id);
create index if not exists materials_batch_id_idx on public.materials (batch_id);
create index if not exists payments_enrolment_id_idx on public.payments (enrolment_id);
create index if not exists progress_reports_batch_id_idx on public.progress_reports (batch_id);
