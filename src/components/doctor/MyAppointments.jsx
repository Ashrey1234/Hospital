import { Calendar, Clock, User, Phone, Mail, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { useState } from 'react';

export default function MyAppointments() {
  const [filter, setFilter] = useState('all');
  const [appointments, setAppointments] = useState([
    { id: 1, patient: 'John Mwamba', age: 45, phone: '+255 712 345 678', email: 'john@email.com', date: '2024-01-15', time: '09:00 AM', type: 'Consultation', status: 'pending', reason: 'Chest pain and difficulty breathing' },
    { id: 2, patient: 'Mary Kitoko', age: 32, phone: '+255 713 456 789', email: 'mary@email.com', date: '2024-01-15', time: '10:30 AM', type: 'Follow-up', status: 'pending', reason: 'Blood pressure check - previously diagnosed with hypertension' },
    { id: 3, patient: 'James Mkuu', age: 28, phone: '+255 714 567 890', email: 'james@email.com', date: '2024-01-15', time: '11:00 AM', type: 'Check-up', status: 'pending', reason: 'General health check-up' },
    { id: 4, patient: 'Sarah Njema', age: 55, phone: '+255 715 678 901', email: 'sarah@email.com', date: '2024-01-15', time: '02:00 PM', type: 'Consultation', status: 'confirmed', reason: 'Diabetes management - need medication adjustment' },
    { id: 5, patient: 'Peter Juma', age: 38, phone: '+255 716 789 012', email: 'peter@email.com', date: '2024-01-14', time: '09:30 AM', type: 'Follow-up', status: 'completed', reason: 'Post surgery check and wound inspection' },
    { id: 6, patient: 'Grace Moshi', age: 42, phone: '+255 717 890 123', email: 'grace@email.com', date: '2024-01-16', time: '11:30 AM', type: 'Consultation', status: 'pending', reason: 'Severe headaches for the past week' },
    { id: 7, patient: 'David Kombe', age: 50, phone: '+255 718 901 234', email: 'david@email.com', date: '2024-01-14', time: '03:00 PM', type: 'Check-up', status: 'completed', reason: 'Routine cardiovascular check' },
  ]);

  const handleConfirm = (id) => {
    setAppointments(appointments.map(apt => 
      apt.id === id ? { ...apt, status: 'confirmed' } : apt
    ));
  };

  const handleReject = (id) => {
    if (window.confirm('Are you sure you want to reject this appointment?')) {
      setAppointments(appointments.map(apt => 
        apt.id === id ? { ...apt, status: 'rejected' } : apt
      ));
    }
  };

  const handleComplete = (id) => {
    setAppointments(appointments.map(apt => 
      apt.id === id ? { ...apt, status: 'completed' } : apt
    ));
  };

  const filteredAppointments = appointments.filter(apt => {
    if (filter === 'all') return true;
    return apt.status === filter;
  });

  const stats = {
    total: appointments.length,
    pending: appointments.filter(a => a.status === 'pending').length,
    confirmed: appointments.filter(a => a.status === 'confirmed').length,
    completed: appointments.filter(a => a.status === 'completed').length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
          <Calendar className="w-8 h-8 text-blue-600" />
          Appointment Requests
        </h1>
        <p className="text-gray-600 mt-1">Review and manage patient appointment requests</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-md p-4">
          <p className="text-gray-600 text-sm">Total Requests</p>
          <p className="text-2xl font-bold text-gray-800 mt-1">{stats.total}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-4">
          <p className="text-gray-600 text-sm">Pending Review</p>
          <p className="text-2xl font-bold text-yellow-600 mt-1">{stats.pending}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-4">
          <p className="text-gray-600 text-sm">Confirmed</p>
          <p className="text-2xl font-bold text-green-600 mt-1">{stats.confirmed}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-4">
          <p className="text-gray-600 text-sm">Completed</p>
          <p className="text-2xl font-bold text-gray-600 mt-1">{stats.completed}</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-xl shadow-md p-4">
        <div className="flex gap-2 flex-wrap">
          {['all', 'pending', 'confirmed', 'completed', 'rejected'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg capitalize transition-colors ${
                filter === status
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {status === 'all' ? 'All Requests' : status}
            </button>
          ))}
        </div>
      </div>

      {/* Appointments List */}
      <div className="grid grid-cols-1 gap-4">
        {filteredAppointments.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-8 text-center">
            <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600">No appointment requests found</p>
          </div>
        ) : (
          filteredAppointments.map((appointment) => (
            <div key={appointment.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow border-l-4" 
              style={{
                borderLeftColor: 
                  appointment.status === 'confirmed' ? '#22c55e' :
                  appointment.status === 'pending' ? '#eab308' :
                  appointment.status === 'rejected' ? '#ef4444' :
                  '#6b7280'
              }}>
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                        <User className="w-5 h-5 text-blue-600" />
                        {appointment.patient}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">Age: {appointment.age} years • {appointment.type}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${
                      appointment.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                      appointment.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      appointment.status === 'rejected' ? 'bg-red-100 text-red-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {appointment.status}
                    </span>
                  </div>

                  {/* Reason for Visit */}
                  <div className="mb-3 p-3 bg-blue-50 rounded-lg">
                    <p className="text-xs font-semibold text-blue-800 mb-1">Reason for Visit:</p>
                    <p className="text-sm text-gray-700">{appointment.reason}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span className="font-medium">{appointment.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="font-medium">{appointment.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gray-400" />
                      <span>{appointment.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <span className="truncate">{appointment.email}</span>
                    </div>
                  </div>
                </div>

                <div className="flex lg:flex-col gap-2 lg:min-w-[160px]">
                  {appointment.status === 'pending' && (
                    <>
                      <button 
                        onClick={() => handleConfirm(appointment.id)}
                        className="flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Confirm
                      </button>
                      <button 
                        onClick={() => handleReject(appointment.id)}
                        className="flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
                      >
                        <XCircle className="w-4 h-4" />
                        Reject
                      </button>
                    </>
                  )}
                  {appointment.status === 'confirmed' && (
                    <button 
                      onClick={() => handleComplete(appointment.id)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium whitespace-nowrap"
                    >
                      Mark Complete
                    </button>
                  )}
                  {appointment.status === 'completed' && (
                    <button className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm font-medium whitespace-nowrap">
                      View Details
                    </button>
                  )}
                  {appointment.status === 'rejected' && (
                    <span className="px-4 py-2 bg-red-50 text-red-700 rounded-lg text-sm font-medium text-center">
                      Rejected
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
