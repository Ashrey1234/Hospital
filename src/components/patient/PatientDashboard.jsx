import { Calendar, FileText, Heart, Clock } from 'lucide-react';

export default function PatientDashboard() {
  const stats = [
    { label: 'Upcoming Appointments', value: '2', icon: Calendar, color: 'bg-blue-500' },
    { label: 'Medical Records', value: '15', icon: FileText, color: 'bg-green-500' },
    { label: 'Prescriptions', value: '3', icon: Heart, color: 'bg-red-500' },
    { label: 'Completed Visits', value: '24', icon: Clock, color: 'bg-purple-500' },
  ];

  const upcomingAppointments = [
    { id: 1, doctor: 'Dr. Sarah Johnson', specialty: 'Cardiologist', date: '2024-01-15', time: '10:00 AM' },
    { id: 2, doctor: 'Dr. Michael Chen', specialty: 'General Practitioner', date: '2024-01-20', time: '02:30 PM' },
  ];

  const recentPrescriptions = [
    { id: 1, medication: 'Amoxicillin 500mg', doctor: 'Dr. Sarah Johnson', date: '2024-01-10' },
    { id: 2, medication: 'Ibuprofen 400mg', doctor: 'Dr. Michael Chen', date: '2024-01-08' },
    { id: 3, medication: 'Vitamin D3', doctor: 'Dr. Sarah Johnson', date: '2024-01-05' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Welcome Back!</h1>
        <p className="text-gray-600 mt-1">Manage your health and appointments</p>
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

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl shadow-md p-6 text-white">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg p-4 text-left transition-colors">
            <Calendar className="w-6 h-6 mb-2" />
            <p className="font-medium">Book Appointment</p>
            <p className="text-sm text-blue-100">Schedule a new visit</p>
          </button>
          <button className="bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg p-4 text-left transition-colors">
            <FileText className="w-6 h-6 mb-2" />
            <p className="font-medium">View Records</p>
            <p className="text-sm text-blue-100">Access medical history</p>
          </button>
          <button className="bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg p-4 text-left transition-colors">
            <Heart className="w-6 h-6 mb-2" />
            <p className="font-medium">Prescriptions</p>
            <p className="text-sm text-blue-100">View active medications</p>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Appointments */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Upcoming Appointments</h2>
          <div className="space-y-3">
            {upcomingAppointments.map((appointment) => (
              <div key={appointment.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium text-gray-800">{appointment.doctor}</p>
                    <p className="text-sm text-gray-600">{appointment.specialty}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-sm text-gray-500">
                        📅 {appointment.date}
                      </span>
                      <span className="text-sm text-gray-500">
                        🕒 {appointment.time}
                      </span>
                    </div>
                  </div>
                  <button className="text-sm text-blue-600 hover:underline">Cancel</button>
                </div>
              </div>
            ))}
            {upcomingAppointments.length === 0 && (
              <p className="text-gray-500 text-center py-4">No upcoming appointments</p>
            )}
          </div>
        </div>

        {/* Recent Prescriptions */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Prescriptions</h2>
          <div className="space-y-3">
            {recentPrescriptions.map((prescription) => (
              <div key={prescription.id} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-800">{prescription.medication}</p>
                  <p className="text-sm text-gray-600">{prescription.doctor}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">{prescription.date}</p>
                  <button className="text-sm text-green-600 hover:underline">View</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
