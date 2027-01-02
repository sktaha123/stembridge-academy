import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const BRAND = 'STEMbridge with Maria';
const SITE = 'https://www.bridgingstemwithmaria.com';
const DEFAULT_DESC = 'Live online Maths and Science classes that build deep understanding. Foundation (Grades 4–7), Advanced (Std 8–12), Personalised 1:1, NEET preparation and academic counselling, for students worldwide.';

// Title and description for each page. Used by the browser tab, Google and link previews that run scripts.
const PAGES: Record<string, [string, string?]> = {
  '/': [`${BRAND} · Understand Deeply. Perform Naturally.`],
  '/programs': ['Programs', 'All STEMbridge with Maria programs: Foundation, Advanced, Personalised 1:1, competitive exam preparation and academic counselling. Live and online.'],
  '/programs/foundation': ['Foundation Program (Grades 4–7)', 'Live online Science and Maths for Grades 4–7: strong concepts, structured problem-solving and confidence. 11 classes a month per subject.'],
  '/programs/advanced': ['Advanced Program (Std 8–12)', 'Biology, Chemistry, Physics and Maths for Standards 8–12, live online. Choose one to four subjects, 11 classes a month per subject.'],
  '/programs/personalized': ['Personalised 1:1 Learning', 'One-on-one live online classes in any STEM subject, from Grade 4 to university, planned around the student.'],
  '/programs/competitive-exams': ['Competitive Exam Preparation', 'Conceptual clarity, analytical thinking and exam practice for competitive examinations, starting with NEET revision in Biology and Chemistry.'],
  '/programs/academic-counselling': ['Academic Counselling', 'Private one-to-one academic guidance on learning gaps, subject choices, study approaches and exam readiness.'],
  '/about': ['About Maria', 'Meet Maria, founder of STEMbridge with Maria: 9+ years of teaching Maths and Science from Grade 4 to university.'],
  '/how-we-teach': ['How We Teach', 'Five principles behind every STEMbridge with Maria class: understanding the why, reasoning, practice and feedback.'],
  '/faq': ['FAQ', 'Answers about programs, classes, fees, payments, free demo classes and enrolment at STEMbridge with Maria.'],
  '/contact': ['Contact & Enrolment', 'Send an enquiry or message to STEMbridge with Maria. We reply within one working day.'],
  '/registration': ['Registration', 'Submit your interest or register directly for a STEMbridge with Maria program.'],
  '/free-demo': ['Free Demo Class', 'Book a free demo class with STEMbridge with Maria and see how we teach before you enrol.'],
  '/policies': ['Policies', 'Terms, privacy, enrolment and payment, cancellation and refund, and service delivery policies of STEMbridge with Maria.'],
  '/checkout': ['Register'],
  '/login': ['Log in'], '/register': ['Create an account'], '/forgot-password': ['Reset password'],
  '/reset-password': ['Set a new password'], '/account': ['My account'],
};

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.content = value;
}

export default function PageMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const entry = PAGES[pathname]
      ?? (pathname.startsWith('/dashboard') ? ['Parent portal'] : pathname.startsWith('/admin') ? ['Admin'] : pathname.startsWith('/payment') ? ['Payment'] : ['Page not found']);
    const title = pathname === '/' ? entry[0] : `${entry[0]} · ${BRAND}`;
    const desc = entry[1] ?? DEFAULT_DESC;
    document.title = title;
    setMeta('name', 'description', desc);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:url', SITE + pathname);
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
    link.href = SITE + pathname;
  }, [pathname]);
  return null;
}
