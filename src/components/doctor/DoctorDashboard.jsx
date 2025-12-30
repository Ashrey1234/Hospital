import { Calendar, Users, Clock, Activity } from 'lucide-react';

export default function DoctorDashboard() {
  const stats = [
    { label: 'Today\'s Appointments', value: '12', icon: Calendar, color: 'bg-blue-500' },
    { label: 'Total Patients', value: '248', icon: Users, color: 'bg-green-500' },
    { label: 'Pending Reviews', value: '8', icon: Clock, color: 'bg-yellow-500' },
    { label: 'Completed Today', value: '7', icon: Activity, color: 'bg-purple-500' },
  ];

  const upcomingAppointments = [
    { id: 1, patient: 'John Mwamba', time: '09:00 AM', type: 'Consultation' },
    { id: 2, patient: 'Mary Kitoko', time: '10:30 AM', type: 'Follow-up' },
    { id: 3, patient: 'James Mkuu', time: '11:00 AM', type: 'Check-up' },
    { id: 4, patient: 'Sarah Njema', time: '02:00 PM', type: 'Consultation' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Welcome Back, Dr. Smith</h1>
        <p className="text-gray-600 mt-1">Here's what's happening with your practice today</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-800 mt-2">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Appointments */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Today's Appointments</h2>
          <div className="space-y-3">
            {upcomingAppointments.map((appointment) => (
              <div key={appointment.id} className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-800">{appointment.patient}</p>
                  <p className="text-sm text-gray-600">{appointment.type}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-blue-600">{appointment.time}</p>
                  <button className="text-sm text-blue-600 hover:underline">View Details</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm text-gray-800">Completed consultation with John Mwamba</p>
                <p className="text-xs text-gray-500">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm text-gray-800">Updated prescription for Mary Kitoko</p>
                <p className="text-xs text-gray-500">4 hours ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm text-gray-800">New appointment request pending</p>
                <p className="text-xs text-gray-500">5 hours ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
