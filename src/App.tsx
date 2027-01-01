import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './auth/AuthProvider';
import { RequireAdmin, RequireAuth } from './auth/Guards';
import SiteLayout from './site/SiteLayout';
import Home from './site/pages/Home';
import Programs from './site/pages/Programs';
import Foundation from './site/pages/Foundation';
import Advanced from './site/pages/Advanced';
import Personalized from './site/pages/Personalized';
import CompetitiveExams from './site/pages/CompetitiveExams';
import Counselling from './site/pages/Counselling';
import About from './site/pages/About';
import HowWeTeach from './site/pages/HowWeTeach';
import Homeschooling from './site/pages/Homeschooling';
import LearningExperiences from './site/pages/LearningExperiences';
import Faq from './site/pages/Faq';
import Contact from './site/pages/Contact';
import Policies from './site/pages/Policies';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import Checkout from './portal/Checkout';
import { PaymentFailed, PaymentSuccess } from './portal/PaymentResult';
import { Classes, DashboardLayout, Materials, Messages, Overview, Payments, Profile, Progress } from './portal/Dashboard';
import {
  AdminAnnouncements, AdminBatches, AdminClasses, AdminInbox, AdminLayout, AdminMaterials, AdminPayments, AdminProgress, AdminStudents, AdminToday, AdminUsers,
} from './portal/Admin';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/programs/foundation" element={<Foundation />} />
            <Route path="/programs/advanced" element={<Advanced />} />
            <Route path="/programs/personalized" element={<Personalized />} />
            <Route path="/programs/competitive-exams" element={<CompetitiveExams />} />
            <Route path="/programs/academic-counselling" element={<Counselling />} />
            <Route path="/about" element={<About />} />
            <Route path="/how-we-teach" element={<HowWeTeach />} />
            <Route path="/homeschooling" element={<Homeschooling />} />
            <Route path="/learning-experiences" element={<LearningExperiences />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/contact" element={<Contact />} />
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
            <Route path="messages" element={<Messages />} />
            <Route path="profile" element={<Profile />} />
          </Route>
          <Route path="/admin" element={<RequireAdmin><AdminLayout /></RequireAdmin>}>
            <Route index element={<AdminToday />} />
            <Route path="inbox" element={<AdminInbox />} />
            <Route path="students" element={<AdminStudents />} />
            <Route path="batches" element={<AdminBatches />} />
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
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
