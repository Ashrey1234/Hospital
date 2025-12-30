import { 
  LayoutDashboard, 
  Users, 
  UserCog, 
  Calendar, 
  FileText, 
  ClipboardList, 
  Settings, 
  Bell,
  LogOut,
  X,
  Menu,
  UserCircle,
  Stethoscope,
  Heart,
  Activity
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

function Sidebar({ currentPage, setCurrentPage, isMobileOpen, setIsMobileOpen }) {
  const { user, userRole, logout } = useAuth();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const adminMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'manage-doctors', label: 'Manage Doctors', icon: UserCog },
    { id: 'manage-patients', label: 'Manage Patients', icon: Users },
    { id: 'manage-appointments', label: 'Appointments', icon: Calendar },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'audit-logs', label: 'Audit Logs', icon: ClipboardList },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  const doctorMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'appointments', label: 'My Appointments', icon: Calendar },
    // { id: 'patients', label: 'My Patients', icon: Users },
    { id: 'schedule', label: 'My Schedule', icon: ClipboardList },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  const patientMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'appointments', label: 'My Appointments', icon: Calendar },
    { id: 'doctors', label: 'Find Doctors', icon: Stethoscope },
    { id: 'records', label: 'Medical Records', icon: FileText },
    { id: 'prescriptions', label: 'Prescriptions', icon: Heart },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  const menuItems = 
    userRole === 'admin' ? adminMenuItems : 
    userRole === 'doctor' ? doctorMenuItems : 
    patientMenuItems;

  const handleLogout = () => {
    setShowLogoutModal(true);
  };

  const confirmLogout = () => {
    setShowLogoutModal(false);
    logout();
  };

  const cancelLogout = () => {
    setShowLogoutModal(false);
  };

  return (
    <>
      {/* Mobile overlay - only on mobile */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden animate-fade-in"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:relative inset-y-0 left-0 z-50 lg:z-auto
          w-64 bg-gradient-to-b from-blue-600 to-blue-800 
          text-white shadow-2xl
          transition-transform duration-300 ease-in-out lg:transition-none
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-blue-500">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Activity className="w-8 h-8" />
                <div>
                  <h1 className="text-xl font-bold">HealthCare</h1>
                  <p className="text-blue-200 text-xs capitalize">{userRole} Portal</p>
                </div>
              </div>
              <button
                onClick={() => setIsMobileOpen(false)}
                className="lg:hidden p-2 hover:bg-blue-700 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4">
            <div className="space-y-1">
              {menuItems.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setIsMobileOpen(false);
                  }}
                  className={`
                    w-full flex items-center space-x-3 px-4 py-3 rounded-lg
                    transition-all duration-200 transform
                    hover:bg-blue-700 hover:translate-x-1 hover:shadow-lg
                    ${currentPage === item.id ? 'bg-blue-700 shadow-lg scale-105' : ''}
                  `}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </div>
          </nav>

          {/* Logout Button - Always visible */}
          <div className="p-4 border-t border-blue-500">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors duration-200"
            >
              <LogOut size={20} />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Logout Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60]">
          <div className="bg-white rounded-xl p-6 w-full max-w-md animate-fade-in mx-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <LogOut className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">Logout</h2>
                <p className="text-sm text-gray-600">Are you sure?</p>
              </div>
            </div>
            <p className="text-gray-700 mb-6">
              Do you want to logout from your account?
            </p>
            <div className="flex gap-3">
              <button
                onClick={cancelLogout}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={confirmLogout}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Sidebar;
