import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './components/Login';
import Sidebar from './components/Sidebar';

// Patient pages
import PatientDashboard from './pages/patient/PatientDashboard';
import DoctorsList from './pages/patient/DoctorsList';
import BookAppointment from './pages/patient/BookAppointment';
import MyAppointments from './pages/patient/MyAppointments';

// Doctor pages
import DoctorDashboard from './pages/doctor/DoctorDashboard';
import AppointmentRequests from './pages/doctor/AppointmentRequests';
import DoctorSchedule from './pages/doctor/DoctorSchedule';

// Admin pages
import AdminDashboard from './components/admin/AdminDashboard';
import ManageDoctors from './components/admin/ManageDoctors';
import ManagePatients from './components/admin/ManagePatients';
import ManageAppointments from './components/admin/ManageAppointments';

// Shared pages
import Notifications from './pages/shared/Notifications';
import Profile from './pages/shared/Profile';

function MainApp() {
  const { user, userRole, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
        <div className="text-blue-600 text-xl font-medium">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  const handleBookFromDoctorsList = (doctor) => {
    setSelectedDoctor(doctor);
    setCurrentPage('book');
  };

  const handleBackToDoctors = () => {
    setSelectedDoctor(null);
    setCurrentPage('doctors');
  };

  const handleBookingSuccess = () => {
    setSelectedDoctor(null);
    setCurrentPage('appointments');
  };

  const renderPage = () => {
    // Admin pages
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
            <div className="p-8">
              <div className="bg-white rounded-xl shadow-md p-8">
                <h1 className="text-2xl font-bold text-gray-800">Reports</h1>
                <p className="text-gray-600 mt-4">Reports functionality coming soon...</p>
              </div>
            </div>
          );
        case 'audit-logs':
          return (
            <div className="p-8">
              <div className="bg-white rounded-xl shadow-md p-8">
                <h1 className="text-2xl font-bold text-gray-800">Audit Logs</h1>
                <p className="text-gray-600 mt-4">Audit logs functionality coming soon...</p>
              </div>
            </div>
          );
        case 'settings':
          return (
            <div className="p-8">
              <div className="bg-white rounded-xl shadow-md p-8">
                <h1 className="text-2xl font-bold text-gray-800">System Settings</h1>
                <p className="text-gray-600 mt-4">System settings functionality coming soon...</p>
              </div>
            </div>
          );
        case 'notifications':
          return <Notifications />;
        case 'profile':
          return <Profile />;
        default:
          return <AdminDashboard />;
      }
    }
    
    // Patient pages
    if (userRole === 'patient') {
      switch (currentPage) {
        case 'dashboard':
          return <PatientDashboard />;
        case 'doctors':
          return <DoctorsList onBookAppointment={handleBookFromDoctorsList} />;
        case 'book':
          return (
            <BookAppointment
              selectedDoctor={selectedDoctor}
              onBack={selectedDoctor ? handleBackToDoctors : null}
              onSuccess={handleBookingSuccess}
            />
          );
        case 'appointments':
          return <MyAppointments />;
        case 'notifications':
          return <Notifications />;
        case 'profile':
          return <Profile />;
        default:
          return <PatientDashboard />;
      }
    }
    
    // Doctor pages
    if (userRole === 'doctor') {
      switch (currentPage) {
        case 'dashboard':
          return <DoctorDashboard />;
        case 'requests':
          return <AppointmentRequests />;
        case 'schedule':
          return <DoctorSchedule />;
        case 'respond':
          return <AppointmentRequests />;
        case 'notifications':
          return <Notifications />;
        case 'profile':
          return <Profile />;
        default:
          return <DoctorDashboard />;
      }
    }

    return <div>Invalid role</div>;
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />
      <main className="flex-1 overflow-auto">
        {renderPage()}
      </main>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}

export default App;
