import { Users, Search, Eye, FileText, Phone, Mail, MapPin, Calendar, X, Save, Plus } from 'lucide-react';
import { useState } from 'react';

export default function MyPatients() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showModal, setShowModal] = useState(false);
  
  const [diagnosis, setDiagnosis] = useState('');
  const [prescription, setPrescription] = useState('');

  const [patients, setPatients] = useState([
    { 
      id: 1, 
      name: 'John Mwamba', 
      age: 45, 
      gender: 'Male', 
      phone: '+255 712 345 678', 
      email: 'john@email.com', 
      location: 'Dar es Salaam', 
      lastVisit: '2024-01-10', 
      visits: 5, 
      condition: 'Hypertension',
      medicalHistory: [
        { date: '2024-01-10', diagnosis: 'Hypertension', prescription: 'Amlodipine 5mg, once daily' },
        { date: '2023-12-15', diagnosis: 'High Blood Pressure', prescription: 'Lifestyle changes, low salt diet' }
      ]
    },
    { 
      id: 2, 
      name: 'Mary Kitoko', 
      age: 32, 
      gender: 'Female', 
      phone: '+255 713 456 789', 
      email: 'mary@email.com', 
      location: 'Arusha', 
      lastVisit: '2024-01-12', 
      visits: 3, 
      condition: 'Diabetes',
      medicalHistory: [
        { date: '2024-01-12', diagnosis: 'Type 2 Diabetes', prescription: 'Metformin 500mg, twice daily' }
      ]
    },
    { id: 3, name: 'James Mkuu', age: 28, gender: 'Male', phone: '+255 714 567 890', email: 'james@email.com', location: 'Mwanza', lastVisit: '2024-01-08', visits: 2, condition: 'Asthma' },
    { id: 4, name: 'Sarah Njema', age: 55, gender: 'Female', phone: '+255 715 678 901', email: 'sarah@email.com', location: 'Dodoma', lastVisit: '2024-01-14', visits: 8, condition: 'Arthritis' },
    { id: 5, name: 'Peter Juma', age: 38, gender: 'Male', phone: '+255 716 789 012', email: 'peter@email.com', location: 'Mbeya', lastVisit: '2024-01-09', visits: 4, condition: 'Back pain' },
    { id: 6, name: 'Grace Moshi', age: 42, gender: 'Female', phone: '+255 717 890 123', email: 'grace@email.com', location: 'Kilimanjaro', lastVisit: '2024-01-11', visits: 6, condition: 'Migraine' },
    { id: 7, name: 'David Kombe', age: 50, gender: 'Male', phone: '+255 718 901 234', email: 'david@email.com', location: 'Tanga', lastVisit: '2024-01-13', visits: 7, condition: 'Heart disease' },
    { id: 8, name: 'Anna Joseph', age: 35, gender: 'Female', phone: '+255 719 012 345', email: 'anna@email.com', location: 'Morogoro', lastVisit: '2024-01-07', visits: 3, condition: 'Thyroid' },
  ]);

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.condition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleViewPatient = (patient) => {
    setSelectedPatient(patient);
    setShowModal(true);
    setDiagnosis('');
    setPrescription('');
  };

  const handleSaveDiagnosis = () => {
    if (!diagnosis || !prescription) {
      alert('Please fill in both diagnosis and prescription');
      return;
    }

    const updatedPatients = patients.map(p => {
      if (p.id === selectedPatient.id) {
        const newRecord = {
          date: new Date().toISOString().split('T')[0],
          diagnosis,
          prescription
        };
        return {
          ...p,
          medicalHistory: [newRecord, ...(p.medicalHistory || [])],
          condition: diagnosis,
          lastVisit: newRecord.date
        };
      }
      return p;
    });

    setPatients(updatedPatients);
    setSelectedPatient({
      ...selectedPatient,
      medicalHistory: [{
        date: new Date().toISOString().split('T')[0],
        diagnosis,
        prescription
      }, ...(selectedPatient.medicalHistory || [])],
      condition: diagnosis
    });
    setDiagnosis('');
    setPrescription('');
    alert('Medical record saved successfully!');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
          <Users className="w-8 h-8 text-blue-600" />
          My Patients
        </h1>
        <p className="text-gray-600 mt-1">View and manage all your patient records</p>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-xl shadow-md p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search patients by name or condition..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-600 text-sm">Total Patients</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{patients.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-600 text-sm">Seen This Week</p>
          <p className="text-3xl font-bold text-green-600 mt-2">12</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-600 text-sm">Active Cases</p>
          <p className="text-3xl font-bold text-blue-600 mt-2">8</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-600 text-sm">Critical Care</p>
          <p className="text-3xl font-bold text-red-600 mt-2">2</p>
        </div>
      </div>

      {/* Patients Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPatients.map((patient) => (
          <div key={patient.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-lg text-gray-800">{patient.name}</h3>
                <p className="text-sm text-gray-600">{patient.age} yrs • {patient.gender}</p>
              </div>
              <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-medium">
                {patient.condition}
              </span>
            </div>

            <div className="space-y-2 text-sm text-gray-600 mb-4">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>{patient.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>{patient.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>Last visit: {patient.lastVisit}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button 
                onClick={() => handleViewPatient(patient)}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
              >
                <Eye className="w-4 h-4" />
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Patient Details Modal */}
      {showModal && selectedPatient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">{selectedPatient.name}</h2>
                <p className="text-gray-600">{selectedPatient.age} years • {selectedPatient.gender}</p>
              </div>
              <button 
                onClick={() => setShowModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Patient Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  <p className="font-medium">{selectedPatient.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-medium">{selectedPatient.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Location</p>
                  <p className="font-medium">{selectedPatient.location}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Visits</p>
                  <p className="font-medium">{selectedPatient.visits}</p>
                </div>
              </div>

              {/* Add New Diagnosis */}
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <Plus className="w-5 h-5 text-blue-600" />
                  Add New Medical Record
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Diagnosis / Condition
                    </label>
                    <input
                      type="text"
                      value={diagnosis}
                      onChange={(e) => setDiagnosis(e.target.value)}
                      placeholder="Enter diagnosis..."
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Prescription / Treatment
                    </label>
                    <textarea
                      value={prescription}
                      onChange={(e) => setPrescription(e.target.value)}
                      placeholder="Enter prescription and dosage..."
                      rows="3"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <button
                    onClick={handleSaveDiagnosis}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    Save Medical Record
                  </button>
                </div>
              </div>

              {/* Medical History */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-green-600" />
                  Medical History
                </h3>
                <div className="space-y-3">
                  {selectedPatient.medicalHistory && selectedPatient.medicalHistory.length > 0 ? (
                    selectedPatient.medicalHistory.map((record, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-600">{record.date}</span>
                        </div>
                        <div className="space-y-2">
                          <div>
                            <span className="text-sm font-semibold text-gray-700">Diagnosis: </span>
                            <span className="text-sm text-gray-600">{record.diagnosis}</span>
                          </div>
                          <div>
                            <span className="text-sm font-semibold text-gray-700">Prescription: </span>
                            <span className="text-sm text-gray-600">{record.prescription}</span>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500 text-center py-4">No medical history available</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
