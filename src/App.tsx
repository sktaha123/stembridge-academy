import PageMeta from './components/PageMeta';
import RouteErrorBoundary from './components/RouteErrorBoundary';
import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './auth/AuthProvider';
import { RegionProvider } from './lib/region';
import { RequireAdmin, RequireAuth } from './auth/Guards';
import SiteLayout from './site/SiteLayout';

const Home = lazy(() => import('./site/pages/Home'));
const Programs = lazy(() => import('./site/pages/Programs'));
const Foundation = lazy(() => import('./site/pages/Foundation'));
const Advanced = lazy(() => import('./site/pages/Advanced'));
const Personalised = lazy(() => import('./site/pages/Personalized'));
const CompetitiveExams = lazy(() => import('./site/pages/CompetitiveExams'));
const Counselling = lazy(() => import('./site/pages/Counselling'));
const About = lazy(() => import('./site/pages/About'));
const HowWeTeach = lazy(() => import('./site/pages/HowWeTeach'));
const Faq = lazy(() => import('./site/pages/Faq'));
const Contact = lazy(() => import('./site/pages/Contact'));
const FreeDemo = lazy(() => import('./site/pages/FreeDemo'));
const Registration = lazy(() => import('./site/pages/Registration'));
const Policies = lazy(() => import('./site/pages/Policies'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('./pages/ForgotPasswordPage'));
const ResetPasswordPage = lazy(() => import('./pages/ResetPasswordPage'));
const Checkout = lazy(() => import('./portal/Checkout'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const pay = () => import('./portal/PaymentResult');
const PaymentSuccess = lazy(() => pay().then((m) => ({ default: m.PaymentSuccess })));
const PaymentFailed = lazy(() => pay().then((m) => ({ default: m.PaymentFailed })));
const dash = () => import('./portal/Dashboard');
const DashboardLayout = lazy(() => dash().then((m) => ({ default: m.DashboardLayout })));
const Overview = lazy(() => dash().then((m) => ({ default: m.Overview })));
const Classes = lazy(() => dash().then((m) => ({ default: m.Classes })));
const Progress = lazy(() => dash().then((m) => ({ default: m.Progress })));
const Materials = lazy(() => dash().then((m) => ({ default: m.Materials })));
const Payments = lazy(() => dash().then((m) => ({ default: m.Payments })));
const Messages = lazy(() => dash().then((m) => ({ default: m.Messages })));
const Profile = lazy(() => dash().then((m) => ({ default: m.Profile })));
const Announcements = lazy(() => dash().then((m) => ({ default: m.Announcements })));
const adm = () => import('./portal/Admin');
const AdminLayout = lazy(() => adm().then((m) => ({ default: m.AdminLayout })));
const AdminToday = lazy(() => adm().then((m) => ({ default: m.AdminToday })));
const AdminInbox = lazy(() => adm().then((m) => ({ default: m.AdminInbox })));
const AdminStudents = lazy(() => adm().then((m) => ({ default: m.AdminStudents })));
const AdminBatches = lazy(() => adm().then((m) => ({ default: m.AdminBatches })));
const AdminFees = lazy(() => adm().then((m) => ({ default: m.AdminFees })));
const AdminClasses = lazy(() => adm().then((m) => ({ default: m.AdminClasses })));
const AdminProgress = lazy(() => adm().then((m) => ({ default: m.AdminProgress })));
const AdminMaterials = lazy(() => adm().then((m) => ({ default: m.AdminMaterials })));
const AdminAnnouncements = lazy(() => adm().then((m) => ({ default: m.AdminAnnouncements })));
const AdminPayments = lazy(() => adm().then((m) => ({ default: m.AdminPayments })));
const AdminUsers = lazy(() => adm().then((m) => ({ default: m.AdminUsers })));


export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
      <RegionProvider>
      <PageMeta />
        <RouteErrorBoundary>
        <Suspense fallback={<div style={{ minHeight: '100vh', background: '#F5F3EE' }} />}>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/programs/foundation" element={<Foundation />} />
            <Route path="/programs/advanced" element={<Advanced />} />
            <Route path="/programs/personalized" element={<Personalised />} />
            <Route path="/programs/competitive-exams" element={<CompetitiveExams />} />
            <Route path="/programs/academic-counselling" element={<Counselling />} />
            <Route path="/about" element={<About />} />
            <Route path="/how-we-teach" element={<HowWeTeach />} />
            <Route path="/homeschooling" element={<Navigate to="/programs#homeschool" replace />} />
            <Route path="/learning-experiences" element={<Navigate to="/" replace />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/free-demo" element={<FreeDemo />} />
            <Route path="/registration" element={<Registration />} />
            <Route path="/policies" element={<Policies />} />
            <Route path="/checkout" element={<RequireAuth><Checkout /></RequireAuth>} />
            <Route path="/payment/success" element={<RequireAuth><PaymentSuccess /></RequireAuth>} />
            <Route path="/payment/pending" element={<RequireAuth><PaymentSuccess /></RequireAuth>} />
            <Route path="/payment/failed" element={<RequireAuth><PaymentFailed /></RequireAuth>} />
          </Route>
          <Route path="/dashboard" element={<RequireAuth><DashboardLayout /></RequireAuth>}>
            <Route index element={<Overview />} />
            <Route path="classes" element={<Classes />} />
            <Route path="progress" element={<Progress />} />
            <Route path="materials" element={<Materials />} />
            <Route path="payments" element={<Payments />} />
            <Route path="announcements" element={<Announcements />} />
            <Route path="messages" element={<Messages />} />
            <Route path="profile" element={<Profile />} />
          </Route>
          <Route path="/admin" element={<RequireAdmin><AdminLayout /></RequireAdmin>}>
            <Route index element={<AdminToday />} />
            <Route path="inbox" element={<AdminInbox />} />
            <Route path="students" element={<AdminStudents />} />
            <Route path="batches" element={<AdminBatches />} />
            <Route path="fees" element={<AdminFees />} />
            <Route path="classes" element={<AdminClasses />} />
            <Route path="progress" element={<AdminProgress />} />
            <Route path="materials" element={<AdminMaterials />} />
            <Route path="announcements" element={<AdminAnnouncements />} />
            <Route path="payments" element={<AdminPayments />} />
            <Route path="users" element={<AdminUsers />} />
          </Route>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/account" element={<Navigate to="/dashboard/profile" replace />} />
          <Route element={<SiteLayout />}><Route path="*" element={<NotFoundPage />} /></Route>
        </Routes>
        </Suspense>
        </RouteErrorBoundary>
      </RegionProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
