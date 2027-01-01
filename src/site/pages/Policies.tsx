import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Crumb } from '../ui';

// Contact and legal details used across the policies. Fill the two bracketed values before going live.
const ACADEMY = 'STEMbridge Academy';
const EMAIL = 'hello@bridgingstemwithmaria.com';
const ADDRESS = '[Registered business address to be added]';
const JURISDICTION = '[City], India';
const UPDATED = '2 January 2027';

type Block = string | { list: ReactNode[] } | { h: string };
type Section = { id: string; title: string; blocks: Block[] };

const SECTIONS: Section[] = [
  {
    id: 'terms',
    title: 'Terms and conditions',
    blocks: [
      `These terms apply to everyone who uses bridgingstemwithmaria.com, creates an account, enrols in a program or books a session with ${ACADEMY} ("we", "us"). By using the website or paying for a program you agree to these terms. If a student is under 18, a parent or guardian must create the account, accept these terms and make any payment on the student's behalf.`,
      { h: 'Our services' },
      'We provide live online classes in Mathematics and Science, one-on-one personalised learning, competitive exam preparation and academic counselling. Classes are taught live over the internet. Program details, schedules, class counts and fees are shown on each program page and at registration, and may be updated for future batches.',
      { h: 'Your account' },
      { list: [
        'Give accurate details when you register, and keep them up to date in your account.',
        'Keep your password private. You are responsible for activity on your account.',
        'One account is used per family, for the student registered on it.',
      ] },
      { h: 'Conduct in class' },
      { list: [
        'Students should join on time, take part respectfully and follow the teacher\'s instructions.',
        'Class links and materials are for the enrolled student only. Do not share, record, copy or publish them. Class recordings are not shared.',
        'We may remove a student from a class, or end an enrollment, for repeated disruption or behaviour that is unsafe or disrespectful to others. Refunds in that case follow the cancellation and refund policy below.',
      ] },
      { h: 'Materials and content' },
      'Worksheets, notes, tests and other materials we provide are our work and are licensed to the enrolled student for personal study only. They may not be resold or shared outside the family.',
      { h: 'Technology' },
      'You need a stable internet connection and a suitable device to join live classes. We are not responsible for classes missed because of problems with your own device, connection or power supply. If a class cannot go ahead because of a problem on our side, we will reschedule it or handle it as set out in the refund policy.',
      { h: 'Results' },
      'We work hard to help every student understand and improve, but learning outcomes depend on many things, including the student\'s own practice. We do not guarantee particular marks, ranks or exam results.',
      { h: 'Limitation of liability' },
      'To the extent allowed by law, our total liability for any claim connected with our services is limited to the fees you paid for the period the claim relates to. We are not liable for indirect or consequential loss.',
      { h: 'Changes and governing law' },
      `We may update these terms from time to time. The version on this page applies from the date shown. These terms are governed by the laws of India, and disputes are subject to the courts of ${JURISDICTION}.`,
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy policy',
    blocks: [
      'This policy explains what personal information we collect, why, and how we look after it.',
      { h: 'What we collect' },
      { list: [
        'Account details: parent or guardian name, email address, phone number and location.',
        'Student details: name, grade or standard, school board and the program, subjects and batch chosen.',
        'Messages and enquiries you send us, including free demo requests.',
        'Payment records: amount, currency, date and status. Card, UPI and bank details are entered on Razorpay\'s secure checkout and are never seen or stored by us.',
        'Learning records: attendance, progress reports and materials shared in your account.',
        'Basic technical information: your approximate country (used only to show prices in rupees or US dollars) and information your browser stores to keep you signed in.',
      ] },
      { h: 'How we use it' },
      { list: [
        'To create and run your account, enrol the student and schedule classes.',
        'To take payments, issue receipts and keep financial records.',
        'To reply to enquiries and send updates about classes, schedules and your enrollment.',
        'To report progress to parents and improve our teaching.',
      ] },
      'We do not sell or rent your information, and we do not use it for advertising.',
      { h: 'Who we share it with' },
      'We share information only with the services that run the academy for us: Supabase (secure database and sign-in), Razorpay (payments), Vercel (website hosting) and our email provider. Each handles data only to provide its service. We may also disclose information if the law requires it.',
      { h: 'Children\'s information' },
      'Student information is provided by a parent or guardian. We collect only what we need to teach the student and report to the family.',
      { h: 'How long we keep it' },
      'We keep account and learning records while the account is active, and payment records for as long as tax and accounting law requires. You can ask us to delete your account, after which we remove personal information we no longer need to keep.',
      { h: 'Your choices' },
      `You can view and update your details in your account at any time. To get a copy of your data, correct something or close your account, email ${EMAIL}.`,
      { h: 'Security' },
      'Accounts are protected by passwords, and access to records is restricted so each family sees only its own information. No system is perfectly secure, but we take reasonable steps to protect your data.',
    ],
  },
  {
    id: 'enrollment-payment',
    title: 'Enrollment and payment policy',
    blocks: [
      { h: 'How enrollment works' },
      { list: [
        'Create an account, add the student, choose a batch and subjects, pick how many months to pay for, and pay online.',
        'A seat is confirmed only when payment succeeds. Starting a payment or filling in the form does not reserve a seat.',
        'Seats are limited. When a batch or subject is full, registration for it closes.',
        'Personalised 1:1 learning and academic counselling are arranged by enquiry, and we confirm the fee and times with you before any payment.',
      ] },
      { h: 'Fees' },
      { list: [
        'Fees are shown in Indian rupees for families in India and in US dollars for families outside India. The amount you pay is the amount shown at checkout.',
        'Foundation and Advanced are charged per month, based on the number of subjects chosen. You can pay for 1, 3 or 5 months at a time. The monthly fee is the same whichever you choose.',
        'Advanced students taking three or four subjects follow a 10-month pathway in two phases. You pay for Phase 1 when you enrol, and Phase 2 is paid before it begins.',
        'Fees for future batches may change. A change never affects months you have already paid for.',
      ] },
      { h: 'Payment methods' },
      'Payments are processed securely by Razorpay. In India you can pay by UPI, cards, netbanking or wallets. International families can pay by card in US dollars. If you prefer a bank transfer, contact us for the details. Your receipt and payment history are available in your account.',
      { h: 'Renewals' },
      'When a paid period ends, you can renew from your account for the next period. Renewing keeps the student\'s existing seat. If a renewal is not paid, the seat may be offered to another student.',
      { h: 'Free demo class' },
      'You can book a free demo class before enrolling. It carries no obligation to join.',
    ],
  },
  {
    id: 'refund',
    title: 'Cancellation and refund policy',
    blocks: [
      { list: [
        'Before the batch starts: if you cancel before the first class, you receive a full refund.',
        'After classes start: the fee for the current month is not refundable. If you paid for more than one month, any later months that have not started are refunded in full.',
        'Classes missed by the student are not refunded or carried forward, unless we have agreed otherwise in writing.',
        'Classes cancelled by us: we reschedule them. If we cannot reschedule within the same month, the fee for those classes is refunded or credited, as you prefer.',
        'Removal for conduct: if we end an enrollment under the terms above, months that have not started are refunded.',
        'Academic counselling: you can reschedule or cancel free of charge up to 24 hours before the session. Later cancellations and missed sessions are not refunded.',
      ] },
      { h: 'How to request a refund' },
      `Email ${EMAIL} from your registered email address with the student's name and the payment you want refunded. We reply within 3 working days. Approved refunds are made to the original payment method within 7 working days, after which your bank or card provider may take a further 5 to 7 working days to show the credit.`,
    ],
  },
  {
    id: 'delivery',
    title: 'Service delivery policy',
    blocks: [
      'All our services are delivered online. We do not ship any physical goods.',
      { list: [
        'After a successful payment, the enrollment appears in your account straight away, along with the batch details.',
        'Class timings, joining links and study materials are shared through your account and by email before classes begin.',
        'Personalised classes and counselling sessions are delivered live online at the times agreed with you.',
        'If you have paid but do not see your enrollment or joining details, email us and we will resolve it within one working day.',
      ] },
    ],
  },
  {
    id: 'counselling',
    title: 'Academic counselling disclaimer',
    blocks: [
      'Academic counselling at STEMbridge is academic guidance: study approaches, learning gaps, subject and stream choices, homeschooling and exam readiness. It is not clinical, medical or psychological counselling or therapy, and it is not a substitute for a qualified mental health professional. If you have concerns about a student\'s health or wellbeing, please consult a qualified professional.',
    ],
  },
  {
    id: 'contact',
    title: 'Contact us',
    blocks: [
      { list: [
        `Academy: ${ACADEMY}`,
        <>Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a></>,
        <>Messages: <Link to="/contact">send us a message</Link> or use WhatsApp from the contact page</>,
        `Address: ${ADDRESS}`,
      ] },
      'We aim to reply to every message within one working day.',
    ],
  },
];

export default function Policies() {
  return (
    <>
      <section className="wrap">
        <Crumb items={[['Home', '/'], ['Policies']]} />
        <h1 className="h1" style={{ paddingTop: 'clamp(20px,3vw,36px)' }}>Policies</h1>
        <p className="small" style={{ marginTop: 10 }}>Last updated {UPDATED}</p>
        <nav aria-label="Policies" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 18 }}>
          {SECTIONS.map((s) => <a key={s.id} href={`#${s.id}`} className="pill" style={{ textDecoration: 'none' }}>{s.title}</a>)}
        </nav>
      </section>
      <section className="wrap" style={{ paddingTop: 24, paddingBottom: 60 }}>
        <div style={{ maxWidth: 820 }}>
        {SECTIONS.map((s) => (
          <article key={s.id} id={s.id} style={{ scrollMarginTop: 100, borderTop: '1px solid #D9DAD7', padding: '24px 0' }}>
            <h2 className="h3" style={{ fontSize: 22, marginBottom: 10 }}>{s.title}</h2>
            {s.blocks.map((b, i) =>
              typeof b === 'string' ? <p key={i} className="body" style={{ fontSize: 15, margin: '0 0 12px' }}>{b}</p>
              : 'h' in b ? <h3 key={i} style={{ fontSize: 16, fontWeight: 600, margin: '18px 0 6px' }}>{b.h}</h3>
              : <ul key={i} className="body" style={{ fontSize: 15, margin: '0 0 12px', paddingLeft: 20, display: 'grid', gap: 6 }}>{b.list.map((li, j) => <li key={j}>{li}</li>)}</ul>,
            )}
          </article>
        ))}
        </div>
      </section>
    </>
  );
}
