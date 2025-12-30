import { useState, useEffect } from 'react';
import { Calendar, Clock, FileText, ArrowLeft, User, Stethoscope } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const generateUUID = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

function BookAppointment({ selectedDoctor, onBack, onSuccess }) {
  const { user } = useAuth();
  const [doctors, setDoctors] = useState([]);
  const [formData, setFormData] = useState({
    doctorId: selectedDoctor?.id || '',
    date: '',
    time: '',
    reason: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadDoctors();
  }, []);

  useEffect(() => {
    // When selectedDoctor changes, update form
    if (selectedDoctor) {
      setFormData(prev => ({
        ...prev,
        doctorId: selectedDoctor.id
      }));
    }
  }, [selectedDoctor]);

  const loadDoctors = () => {
    const storedDoctors = JSON.parse(localStorage.getItem('doctors') || '[]');
    setDoctors(storedDoctors);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validation
    const selectedDate = new Date(formData.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      setError('Cannot book appointment for past dates');
      return;
    }

    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    const doctor = doctors.find(d => d.id === formData.doctorId) || selectedDoctor;

    if (!doctor) {
      setError('Please select a doctor');
      return;
    }

    console.log('Booking for doctor ID:', doctor.id); // Debug

    const newAppointment = {
      id: generateUUID(),
      patientId: user.id,
      patientName: user.name,
      patientEmail: user.email,
      doctorId: doctor.id, // Ensure this matches the doctor's UUID
      doctorName: doctor.name,
      doctorSpecialty: doctor.specialization || '',
      date: formData.date,
      time: formData.time,
      reason: formData.reason,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    console.log('New appointment:', newAppointment); // Debug

    appointments.push(newAppointment);
    localStorage.setItem('appointments', JSON.stringify(appointments));

    setSuccess('Appointment booked successfully!');
    setFormData({
      doctorId: selectedDoctor?.id || '',
      date: '',
      time: '',
      reason: ''
    });

    setTimeout(() => {
      if (onSuccess) onSuccess();
    }, 1500);
  };

  const getSelectedDoctorInfo = () => {
    if (selectedDoctor) return selectedDoctor;
    return doctors.find(d => d.id === formData.doctorId);
  };

  const selectedDoctorInfo = getSelectedDoctorInfo();

  return (
    <div className="p-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Book Appointment</h1>
            <p className="text-gray-600 mt-1">Schedule a visit with your doctor</p>
          </div>
          {onBack && (
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Doctors
            </button>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-md p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Doctor Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Doctor *
              </label>
              
              {/* Show selected doctor info if exists */}
              {selectedDoctor ? (
                <div className="border-2 border-blue-500 bg-blue-50 rounded-lg p-4 mb-3">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                      <Stethoscope className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800">{selectedDoctor.name}</h3>
                      <p className="text-sm text-blue-600">{selectedDoctor.specialization}</p>
                      <p className="text-xs text-gray-600">{selectedDoctor.experience} years experience</p>
                    </div>
                    <div className="text-green-600 font-semibold text-sm">
                      ✓ Selected
                    </div>
                  </div>
                </div>
              ) : (
                <select
                  name="doctorId"
                  value={formData.doctorId}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Choose a doctor...</option>
                  {doctors.map((doctor) => (
                    <option key={doctor.id} value={doctor.id}>
                      {doctor.name} - {doctor.specialization}
                    </option>
                  ))}
                </select>
              )}

              {/* Show doctor details when selected */}
              {!selectedDoctor && selectedDoctorInfo && (
                <div className="mt-3 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Stethoscope className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="font-medium text-gray-800">{selectedDoctorInfo.name}</p>
                      <p className="text-sm text-gray-600">
                        {selectedDoctorInfo.specialization} • {selectedDoctorInfo.experience} years exp.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Date Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Appointment Date *
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            {/* Time Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Appointment Time *
              </label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Select time...</option>
                  <option value="09:00">09:00 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="12:00">12:00 PM</option>
                  <option value="14:00">02:00 PM</option>
                  <option value="15:00">03:00 PM</option>
                  <option value="16:00">04:00 PM</option>
                  <option value="17:00">05:00 PM</option>
                </select>
              </div>
            </div>

            {/* Reason */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Reason for Visit *
              </label>
              <div className="relative">
                <FileText className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                <textarea
                  name="reason"
                  value={formData.reason}
                  onChange={handleChange}
                  rows="4"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Describe your symptoms or reason for the appointment..."
                  required
                />
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg animate-fade-in">
                {error}
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg animate-fade-in">
                {success}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              Book Appointment
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default BookAppointment;
