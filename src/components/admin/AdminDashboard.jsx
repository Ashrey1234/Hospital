import { useState, useEffect } from 'react';
import { Users, UserCheck, Calendar, Clock, TrendingUp, Activity } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalDoctors: 0,
    totalPatients: 0,
    totalAppointments: 0,
    pendingAppointments: 0,
    todayDoctors: 0,
    todayPatients: 0,
    doctorGrowth: 0,
    patientGrowth: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStatistics();
  }, []);

  const fetchStatistics = async () => {
    try {
      setLoading(true);
      setError(null);

      console.log('🔍 Loading dashboard data...');

      // TEMPORARY: Use localStorage data instead of Supabase
      const doctors = JSON.parse(localStorage.getItem('doctors') || '[]');
      const patients = JSON.parse(localStorage.getItem('patients') || '[]');
      const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');

      const pendingCount = appointments.filter(a => a.status === 'pending').length;

      // Get today's registrations
      const today = new Date().toISOString().split('T')[0];
      const todayDoctors = doctors.filter(d => d.createdAt?.startsWith(today)).length;
      const todayPatients = patients.filter(p => p.createdAt?.startsWith(today)).length;

      console.log('✅ Data loaded:', {
        doctors: doctors.length,
        patients: patients.length,
        appointments: appointments.length
      });

      setStats({
        totalDoctors: doctors.length,
        totalPatients: patients.length,
        totalAppointments: appointments.length,
        pendingAppointments: pendingCount,
        todayDoctors: todayDoctors,
        todayPatients: todayPatients,
        doctorGrowth: 0,
        patientGrowth: 0,
      });

      setLoading(false);
    } catch (error) {
      console.error('💥 Error:', error);
      setError(error.message);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="text-gray-600">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-96 px-4">
        <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg max-w-md text-center">
          <h3 className="font-bold text-lg mb-2">⚠️ Error Loading Data</h3>
          <p className="mb-4">{error}</p>
          <button
            onClick={fetchStatistics}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
          >
            🔄 Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Dashboard Overview</h1>
          <p className="text-gray-600 mt-1">System statistics (using local data)</p>
        </div>
        <button
          onClick={fetchStatistics}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          <Activity size={18} />
          Refresh
        </button>
      </div>

      {/* Main Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Doctors Card */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-gray-600 text-sm font-medium uppercase tracking-wide">Total Doctors</p>
              <h3 className="text-4xl font-bold mt-2 text-blue-600">{stats.totalDoctors}</h3>
              <p className="text-xs text-gray-500 mt-2">
                {stats.todayDoctors} registered today
              </p>
            </div>
            <div className="bg-blue-50 p-4 rounded-xl">
              <UserCheck size={36} strokeWidth={2} className="text-blue-600" />
            </div>
          </div>
        </div>

        {/* Total Patients Card */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-gray-600 text-sm font-medium uppercase tracking-wide">Total Patients</p>
              <h3 className="text-4xl font-bold mt-2 text-green-600">{stats.totalPatients}</h3>
              <p className="text-xs text-gray-500 mt-2">
                {stats.todayPatients} registered today
              </p>
            </div>
            <div className="bg-green-50 p-4 rounded-xl">
              <Users size={36} strokeWidth={2} className="text-green-600" />
            </div>
          </div>
        </div>

        {/* Total Appointments Card */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-gray-600 text-sm font-medium uppercase tracking-wide">Total Appointments</p>
              <h3 className="text-4xl font-bold mt-2 text-purple-600">{stats.totalAppointments}</h3>
              <p className="text-xs text-gray-500 mt-2">All time bookings</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-xl">
              <Calendar size={36} strokeWidth={2} className="text-purple-600" />
            </div>
          </div>
        </div>

        {/* Pending Appointments Card */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-gray-600 text-sm font-medium uppercase tracking-wide">Pending Appointments</p>
              <h3 className="text-4xl font-bold mt-2 text-orange-600">{stats.pendingAppointments}</h3>
              <p className="text-xs text-gray-500 mt-2">Action needed</p>
            </div>
            <div className="bg-orange-50 p-4 rounded-xl">
              <Clock size={36} strokeWidth={2} className="text-orange-600" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
