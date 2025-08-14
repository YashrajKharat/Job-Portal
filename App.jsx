import './App.css';
import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import i18n from './i18n';

import Home from './components/Home';
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';
import Jobs from './components/Jobs';
import Browse from './components/Browse';
import Profile from './components/Profile';
import JobDescription from './components/JobDescription';
import Companies from './components/Admin/Companies';
import CompanyCreate from './components/Admin/CompanyCreate';
import CompanySetUp from './components/Admin/CompanySetUp';
import AdminJobs from './components/Admin/AdminJobs';
import PostJobs from './components/Admin/PostJobs';
import Applicants from './components/Admin/Applicants';
import ProtectedRoute from './components/Admin/ProtectedRoute';
import QRGenerator from './components/Admin/QRGenerator';
import QRScanner from './components/QRScanner';
import AdminDashboard from './components/Admin/AdminDashboard';
import CompanyDetails from './components/CompanyDetails';
import ChatComponent from './components/ChatComponent';

const appRouter = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/login", element: <Login /> },
  { path: "/signup", element: <Signup /> },
  { path: "/jobs", element: <Jobs /> },
  { path: "/description/:id", element: <JobDescription /> },
  { path: "/browse", element: <Browse /> },
  { path: "/profile", element: <Profile /> },

  // Admin Routes
  { path: "/admin/companies", element: <ProtectedRoute><Companies /></ProtectedRoute> },
  { path: "/admin/companies/create", element: <CompanyCreate /> },
  { path: "/admin/companies/:id", element: <CompanySetUp /> },
  { path: "/admin/jobs", element: <AdminJobs /> },
  { path: "/admin/jobs/create", element: <PostJobs /> },
  { path: "/admin/jobs/:id/applicants", element: <Applicants /> },
  { path: "/admin/dashboard", element: <AdminDashboard /> },

  // Attendance Routes  
  { path: "/QRGenerator", element: <QRGenerator /> },
  { path: "/QRScanner", element: <QRScanner /> },

  // Company Attendance Records Route
  { path: "/admin/companies/:companyId/attendance", element: <CompanyDetails /> },

  // Chat Route for Sender and Receiver
  { path: "/chat/:senderId/:receiverId", element: <ChatComponent />}
]);

const App = () => {
  const { t } = useTranslation();

  return (
    <div>
      {/* Router */}
      <RouterProvider router={appRouter} />
    </div>
  );
};

export default App;
