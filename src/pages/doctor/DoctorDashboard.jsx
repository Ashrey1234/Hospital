import { useState, useEffect } from 'react';
import {
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  Users,
  Activity,
  User,
  UserCheck,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

function DoctorDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalAppointments: 0,
    pendingAppointments: 0,
    confirmedAppointments: 0,
    todayAppointments: 0,
    malePatients: 0,
    femalePatients: 0,
    totalPatients: 0,
  });
  const [todayAppointments, setTodayAppointments] = useState([]);
  const [weeklyData, setWeeklyData] = useState([]);

  useEffect(() => {
    if (user?.id) {
      console.log('Loading data for doctor ID:', user.id);
      loadData();
      const interval = setInterval(loadData, 5000);
      return () => clearInterval(interval);
    }
  }, [user]);

  const loadData = () => {
    try {
      const allAppointments = JSON.parse(
        localStorage.getItem('appointments') || '[]'
      );
      const allPatients = JSON.parse(localStorage.getItem('patients') || '[]');

      const myAppointments = allAppointments.filter(
        (apt) => apt.doctorId === user.id
      );

      const today = new Date().toISOString().split('T')[0];
      const todayApts = myAppointments.filter(
        (apt) => apt.date === today && apt.status !== 'cancelled'
      );

      // Get unique patients who have appointments with this doctor
      const uniquePatientIds = [...new Set(myAppointments.map((apt) => apt.patientId))];
      const myPatients = allPatients.filter((p) => uniquePatientIds.includes(p.id));

      // Count by gender
      const maleCount = myPatients.filter((p) => p.gender === 'male').length;
      const femaleCount = myPatients.filter((p) => p.gender === 'female').length;

      // Get last 7 days data
      const last7Days = [];
      for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
        const count = myAppointments.filter((apt) => apt.date === dateStr).length;

        last7Days.push({
          day: dayName,
          date: dateStr,
          count: count,
        });
      }

      setStats({
        totalAppointments: myAppointments.length,
        pendingAppointments: myAppointments.filter((a) => a.status === 'pending')
          .length,
        confirmedAppointments: myAppointments.filter((a) => a.status === 'confirmed')
          .length,
        todayAppointments: todayApts.length,
        malePatients: maleCount,
        femalePatients: femaleCount,
        totalPatients: myPatients.length,
      });

      setWeeklyData(last7Days);
      setTodayAppointments(
        todayApts.sort((a, b) => a.time.localeCompare(b.time))
      );
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const statCards = [
    {
      icon: Calendar,
      label: 'Total Appointments',
      value: stats.totalAppointments,
      color: 'bg-blue-500',
    },
    {
      icon: Clock,
      label: 'Pending Requests',
      value: stats.pendingAppointments,
      color: 'bg-yellow-500',
    },
    {
      icon: CheckCircle,
      label: 'Confirmed',
      value: stats.confirmedAppointments,
      color: 'bg-green-500',
    },
    {
      icon: Users,
      label: "Today's Appointments",
      value: stats.todayAppointments,
      color: 'bg-purple-500',
    },
  ];

  const maxWeeklyCount = Math.max(...weeklyData.map((d) => d.count), 1);

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Welcome, Dr. {user?.name?.split(' ').pop()}!
        </h1>
        <p className="text-gray-600 mt-1">Here's your schedule overview</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white rounded-xl shadow-md p-6 animate-fade-in"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-800 mt-2">
                    {stat.value}
                  </p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="text-white" size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Weekly Appointments Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Weekly Appointments
          </h2>
          <div className="space-y-3">
            {weeklyData.map((day, index) => (
              <div key={index} className="flex items-center gap-3">
                <span className="text-sm font-medium text-gray-600 w-12">
                  {day.day}
                </span>
                <div className="flex-1 bg-gray-100 rounded-full h-8 relative overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full transition-all duration-500 flex items-center justify-end pr-3"
                    style={{ width: `${(day.count / maxWeeklyCount) * 100}%` }}
                  >
                    {day.count > 0 && (
                      <span className="text-white text-sm font-semibold">
                        {day.count}
                      </span>
                    )}
                  </div>
                </div>
                <span className="text-xs text-gray-500 w-20">{day.date}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Gender Statistics */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Patient Statistics
          </h2>

          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">
                Total Patients
              </span>
              <span className="text-2xl font-bold text-gray-800">
                {stats.totalPatients}
              </span>
            </div>
          </div>

          {/* Gender Pie Chart */}
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-500 rounded"></div>
                  <span className="text-sm font-medium text-gray-700">Male</span>
                </div>
                <span className="text-sm font-bold text-gray-800">
                  {stats.malePatients}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-blue-500 h-3 rounded-full transition-all duration-500"
                  style={{
                    width:
                      stats.totalPatients > 0
                        ? `${(stats.malePatients / stats.totalPatients) * 100}%`
                        : '0%',
                  }}
                ></div>
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {stats.totalPatients > 0
                  ? `${Math.round(
                      (stats.malePatients / stats.totalPatients) * 100
                    )}%`
                  : '0%'}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-pink-500 rounded"></div>
                  <span className="text-sm font-medium text-gray-700">Female</span>
                </div>
                <span className="text-sm font-bold text-gray-800">
                  {stats.femalePatients}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-pink-500 h-3 rounded-full transition-all duration-500"
                  style={{
                    width:
                      stats.totalPatients > 0
                        ? `${(stats.femalePatients / stats.totalPatients) * 100}%`
                        : '0%',
                  }}
                ></div>
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {stats.totalPatients > 0
                  ? `${Math.round(
                      (stats.femalePatients / stats.totalPatients) * 100
                    )}%`
                  : '0%'}
              </div>
            </div>
          </div>

          {/* Visual Pie Chart */}
          <div className="mt-6 flex justify-center">
            <div className="relative w-40 h-40">
              <svg className="transform -rotate-90" viewBox="0 0 100 100">
                {stats.totalPatients > 0 ? (
                  <>
                    {/* Male segment */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#3B82F6"
                      strokeWidth="20"
                      strokeDasharray={`${(stats.malePatients / stats.totalPatients) * 251.2} 251.2`}
                      strokeDashoffset="0"
                    />
                    {/* Female segment */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#EC4899"
                      strokeWidth="20"
                      strokeDasharray={`${(stats.femalePatients / stats.totalPatients) * 251.2} 251.2`}
                      strokeDashoffset={`-${(stats.malePatients / stats.totalPatients) * 251.2}`}
                    />
                  </>
                ) : (
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#E5E7EB"
                    strokeWidth="20"
                  />
                )}
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <Users className="w-8 h-8 text-gray-400" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Today's Appointments */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Today's Appointments
        </h2>
        {todayAppointments.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No appointments scheduled for today
          </p>
        ) : (
          <div className="space-y-3">
            {todayAppointments.map((apt) => (
              <div
                key={apt.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">
                      {apt.patientName}
                    </p>
                    <p className="text-sm text-gray-600">
                      {apt.time} • {apt.reason}
                    </p>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    apt.status === 'pending'
                      ? 'bg-yellow-100 text-yellow-800'
                      : apt.status === 'confirmed'
                      ? 'bg-green-100 text-green-800'
                      : apt.status === 'cancelled'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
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

export default DoctorDashboard;
