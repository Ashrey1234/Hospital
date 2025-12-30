import { useState, useEffect } from 'react';
import { Calendar, Clock, User, Activity, Stethoscope, TrendingUp } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

function PatientDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalAppointments: 0,
    pendingAppointments: 0,
    completedAppointments: 0,
    upcomingAppointments: 0
  });
  const [recentAppointments, setRecentAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      loadData();
      const interval = setInterval(loadData, 5000);
      return () => clearInterval(interval);
    }
  }, [user]);

  const loadData = () => {
    try {
      setLoading(true);
      const allAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');
      const myAppointments = allAppointments.filter(apt => apt.patientId === user.id);

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const upcoming = myAppointments.filter(apt => {
        const aptDate = new Date(apt.date);
        return aptDate >= today && apt.status !== 'cancelled';
      });

      setStats({
        totalAppointments: myAppointments.length,
        pendingAppointments: myAppointments.filter(a => a.status === 'pending').length,
        completedAppointments: myAppointments.filter(a => a.status === 'completed').length,
        upcomingAppointments: upcoming.length
      });

      const recent = myAppointments
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5);
      setRecentAppointments(recent);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    { icon: Calendar, label: 'Total Appointments', value: stats.totalAppointments, color: 'bg-blue-500', desc: 'All time' },
    { icon: Clock, label: 'Pending', value: stats.pendingAppointments, color: 'bg-yellow-500', desc: 'Awaiting confirmation' },
    { icon: Activity, label: 'Completed', value: stats.completedAppointments, color: 'bg-green-500', desc: 'Finished visits' },
    { icon: TrendingUp, label: 'Upcoming', value: stats.upcomingAppointments, color: 'bg-purple-500', desc: 'Future appointments' }
  ];

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
      completed: 'bg-blue-100 text-blue-800'
    };
    return colors[status] || colors.pending;
  };

  if (loading && recentAppointments.length === 0) {
    return (
      <div className="p-8 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Activity className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
        <p className="text-gray-600 mt-1">Here's your health dashboard overview</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all animate-fade-in">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="text-white" size={24} />
                </div>
              </div>
              <div>
                <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</p>
                <p className="text-xs text-gray-500">{stat.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Appointments - Full Width */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Appointments</h2>
        {recentAppointments.length === 0 ? (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 mb-2">No appointments yet</p>
            <p className="text-sm text-gray-400">Book your first appointment to get started!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {recentAppointments.map((apt) => (
              <div key={apt.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Stethoscope className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">{apt.doctorName}</p>
                    <p className="text-sm text-gray-600">{apt.date} at {apt.time}</p>
                    <p className="text-xs text-gray-500 mt-1">{apt.reason?.substring(0, 50)}...</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusColor(apt.status)}`}>
                  {apt.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default PatientDashboard;
