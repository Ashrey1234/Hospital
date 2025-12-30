import { useState, useEffect } from 'react';
import { Calendar, Clock, User, Users, Check, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import MyPatients from './MyPatients';

function DoctorSchedule() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [activeTab, setActiveTab] = useState('appointments');

  useEffect(() => {
    loadAppointments();
  }, [user, selectedDate]);

  const loadAppointments = () => {
    const allAppointments = JSON.parse(
      localStorage.getItem('appointments') || '[]'
    );
    const myAppointments = allAppointments.filter(
      (apt) => 
        apt.doctorId === user.id && 
        apt.date === selectedDate && 
        apt.status !== 'cancelled'
    );
    myAppointments.sort((a, b) => a.time.localeCompare(b.time));
    setAppointments(myAppointments);
  };

  const handleConfirm = (appointmentId) => {
    const allAppointments = JSON.parse(
      localStorage.getItem('appointments') || '[]'
    );
    const updatedAppointments = allAppointments.map((apt) =>
      apt.id === appointmentId ? { ...apt, status: 'confirmed' } : apt
    );
    localStorage.setItem('appointments', JSON.stringify(updatedAppointments));
    loadAppointments();
    alert('Appointment confirmed successfully!');
  };

  const handleReject = (appointmentId) => {
    if (!confirm('Are you sure you want to reject this appointment?')) {
      return;
    }
    const allAppointments = JSON.parse(
      localStorage.getItem('appointments') || '[]'
    );
    const updatedAppointments = allAppointments.map((apt) =>
      apt.id === appointmentId ? { ...apt, status: 'cancelled' } : apt
    );
    localStorage.setItem('appointments', JSON.stringify(updatedAppointments));
    loadAppointments();
    alert('Appointment rejected!');
  };

  return (
    <div className="p-8">
      {/* Tabs Navigation */}
      <div className="mb-6 border-b border-gray-200">
        <div className="flex gap-4">
          <button
            onClick={() => setActiveTab('appointments')}
            className={`flex items-center gap-2 px-6 py-3 font-semibold border-b-2 transition-colors ${
              activeTab === 'appointments'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            <Calendar className="w-5 h-5" />
            My Appointments
          </button>
          <button
            onClick={() => setActiveTab('patients')}
            className={`flex items-center gap-2 px-6 py-3 font-semibold border-b-2 transition-colors ${
              activeTab === 'patients'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            <Users className="w-5 h-5" />
            My Patients
          </button>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'appointments' ? (
        <>
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">My Appointments</h1>
            <p className="text-gray-600">Manage and view your appointment requests</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <div className="flex items-center gap-4">
              <Calendar className="w-6 h-6 text-blue-600" />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <span className="text-gray-600">
                {appointments.length} appointment
                {appointments.length !== 1 ? 's' : ''} scheduled
              </span>
            </div>
          </div>

          {appointments.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md p-12 text-center">
              <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                No Appointments
              </h3>
              <p className="text-gray-500">
                You have no appointments scheduled for this date
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {appointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Clock className="w-8 h-8 text-blue-600" />
                      </div>
                      <div className="text-2xl font-bold text-blue-600">
                        {appointment.time}
                      </div>
                      <div className="flex-1 ml-6">
                        <div className="flex items-center gap-2 mb-1">
                          <User className="w-5 h-5 text-gray-600" />
                          <h3 className="text-lg font-semibold text-gray-800">
                            {appointment.patientName}
                          </h3>
                        </div>
                        <p className="text-gray-600">{appointment.reason}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`px-4 py-2 rounded-full text-sm font-semibold ${
                          appointment.status === 'confirmed'
                            ? 'bg-green-100 text-green-800'
                            : appointment.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {appointment.status}
                      </span>
                      {appointment.status === 'pending' && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleConfirm(appointment.id)}
                            className="p-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                            title="Confirm Appointment"
                          >
                            <Check className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleReject(appointment.id)}
                            className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                            title="Reject Appointment"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      ) : (
        <MyPatients />
      )}
    </div>
  );
}

export default DoctorSchedule;
