import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Sidebar from './Sidebar';

// Admin Components
import AdminDashboard from './admin/AdminDashboard';
import ManageDoctors from './admin/ManageDoctors';
import ManagePatients from './admin/ManagePatients';
import ManageAppointments from './admin/ManageAppointments';
import Settings from './admin/Settings';
import Profile from './admin/Profile';

// Doctor Components
import DoctorDashboard from './doctor/DoctorDashboard';
import MyAppointments from './doctor/MyAppointments';
import MyPatients from './doctor/MyPatients';

// Patient Components
import PatientDashboard from './patient/PatientDashboard';

export default function Dashboard() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { userRole } = useAuth();

  const renderPage = () => {
    // Admin Pages
    if (userRole === 'admin') {
      switch (currentPage) {
        case 'dashboard':
          return <AdminDashboard />;
        case 'manage-doctors':
          return <ManageDoctors />;
        case 'manage-patients':
          return <ManagePatients />;
        case 'manage-appointments':
          return <ManageAppointments />;
        case 'reports':
          return (
            <div className="bg-white rounded-xl shadow-md p-8">
              <h1 className="text-2xl font-bold text-gray-800">Reports</h1>
              <p className="text-gray-600 mt-4">Reports functionality coming soon...</p>
            </div>
          );
        case 'audit-logs':
          return (
            <div className="bg-white rounded-xl shadow-md p-8">
              <h1 className="text-2xl font-bold text-gray-800">Audit Logs</h1>
              <p className="text-gray-600 mt-4">Audit logs functionality coming soon...</p>
            </div>
          );
        case 'settings':
          return <Settings />;
        case 'profile':
          return <Profile />;
        case 'notifications':
          return (
            <div className="bg-white rounded-xl shadow-md p-8">
              <h1 className="text-2xl font-bold text-gray-800">Notifications</h1>
              <p className="text-gray-600 mt-4">No new notifications</p>
            </div>
          );
        default:
          return <AdminDashboard />;
      }
    }

    // Doctor Pages
    if (userRole === 'doctor') {
      switch (currentPage) {
        case 'dashboard':
          return <DoctorDashboard />;
        case 'appointments':
          return <MyAppointments />;
        case 'patients':
          return <MyPatients />;
        case 'schedule':
          return (
            <div className="bg-white rounded-xl shadow-md p-8">
              <h1 className="text-2xl font-bold text-gray-800">My Schedule</h1>
              <p className="text-gray-600 mt-4">Manage your availability</p>
            </div>
          );
        case 'notifications':
          return (
            <div className="bg-white rounded-xl shadow-md p-8">
              <h1 className="text-2xl font-bold text-gray-800">Notifications</h1>
              <p className="text-gray-600 mt-4">No new notifications</p>
            </div>
          );
        case 'profile':
          return <Profile />;
        case 'settings':
          return <Settings />;
        default:
          return <DoctorDashboard />;
      }
    }

    // Patient Pages
    if (userRole === 'patient') {
      switch (currentPage) {
        case 'dashboard':
          return <PatientDashboard />;
        case 'appointments':
          return (
            <div className="bg-white rounded-xl shadow-md p-8">
              <h1 className="text-2xl font-bold text-gray-800">My Appointments</h1>
              <p className="text-gray-600 mt-4">View and manage your appointments</p>
            </div>
          );
        case 'doctors':
          return (
            <div className="bg-white rounded-xl shadow-md p-8">
              <h1 className="text-2xl font-bold text-gray-800">Find Doctors</h1>
              <p className="text-gray-600 mt-4">Search and book appointments with doctors</p>
            </div>
          );
        case 'records':
          return (
            <div className="bg-white rounded-xl shadow-md p-8">
              <h1 className="text-2xl font-bold text-gray-800">Medical Records</h1>
              <p className="text-gray-600 mt-4">View your medical history</p>
            </div>
          );
        case 'prescriptions':
          return (
            <div className="bg-white rounded-xl shadow-md p-8">
              <h1 className="text-2xl font-bold text-gray-800">Prescriptions</h1>
              <p className="text-gray-600 mt-4">View your prescriptions</p>
            </div>
          );
        case 'notifications':
          return (
            <div className="bg-white rounded-xl shadow-md p-8">
              <h1 className="text-2xl font-bold text-gray-800">Notifications</h1>
              <p className="text-gray-600 mt-4">No new notifications</p>
            </div>
          );
        case 'profile':
          return <Profile />;
        case 'settings':
          return <Settings />;
        default:
          return <PatientDashboard />;
      }
    }

    // Fallback
    return (
      <div className="bg-white rounded-xl shadow-md p-8">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-600 mt-4">Welcome to your dashboard</p>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />
      
      <main className="flex-1 p-6 overflow-y-auto lg:ml-0">
        <div className="max-w-7xl mx-auto">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}
