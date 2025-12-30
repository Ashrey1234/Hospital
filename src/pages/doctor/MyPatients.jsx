import { useState, useEffect } from 'react';
import { User, FileText, Plus, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

function MyPatients() {
  const { user } = useAuth();
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [issue, setIssue] = useState('');
  const [medicine, setMedicine] = useState('');
  const [records, setRecords] = useState([]);

  useEffect(() => {
    loadPatients();
  }, [user]);

  const loadPatients = () => {
    const allAppointments = JSON.parse(
      localStorage.getItem('appointments') || '[]'
    );
    const uniquePatients = {};
    allAppointments.forEach((apt) => {
      if (apt.doctorId === user.id && apt.status !== 'cancelled') {
        if (!uniquePatients[apt.patientId]) {
          uniquePatients[apt.patientId] = {
            id: apt.patientId,
            name: apt.patientName,
            email: apt.patientEmail || 'N/A',
          };
        }
      }
    });
    setPatients(Object.values(uniquePatients));
  };

  const loadPatientRecords = (patientId) => {
    const allRecords = JSON.parse(
      localStorage.getItem('patientRecords') || '[]'
    );
    const patientRecords = allRecords.filter(
      (r) => r.patientId === patientId && r.doctorId === user.id
    );
    setRecords(patientRecords);
  };

  const handleSelectPatient = (patient) => {
    setSelectedPatient(patient);
    loadPatientRecords(patient.id);
    setIssue('');
    setMedicine('');
  };

  const handleSaveRecord = () => {
    if (!issue.trim() || !medicine.trim()) {
      alert('Please fill in both issue and medicine fields');
      return;
    }

    const allRecords = JSON.parse(
      localStorage.getItem('patientRecords') || '[]'
    );
    const newRecord = {
      id: Date.now().toString(),
      patientId: selectedPatient.id,
      doctorId: user.id,
      issue,
      medicine,
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    allRecords.push(newRecord);
    localStorage.setItem('patientRecords', JSON.stringify(allRecords));
    loadPatientRecords(selectedPatient.id);
    setIssue('');
    setMedicine('');
    alert('Record saved successfully');
  };

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">My Patients</h1>
        <p className="text-gray-600">Manage your patients and their medical records</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Patients List */}
        <div className="col-span-1">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Patients List</h2>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {patients.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No patients yet</p>
              ) : (
                patients.map((patient) => (
                  <button
                    key={patient.id}
                    onClick={() => handleSelectPatient(patient)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      selectedPatient?.id === patient.id
                        ? 'bg-blue-100 border-2 border-blue-600'
                        : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-blue-600" />
                      <div>
                        <p className="font-semibold text-gray-800">{patient.name}</p>
                        <p className="text-xs text-gray-500">{patient.email}</p>
                      </div>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Patient Details and Records */}
        <div className="col-span-2">
          {selectedPatient ? (
            <div className="space-y-6">
              {/* Add New Record */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Plus className="w-5 h-5" />
                  Add Medical Record
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Medical Issue
                    </label>
                    <textarea
                      value={issue}
                      onChange={(e) => setIssue(e.target.value)}
                      placeholder="Describe the patient's medical issue..."
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 resize-none"
                      rows="3"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Prescribed Medicine
                    </label>
                    <textarea
                      value={medicine}
                      onChange={(e) => setMedicine(e.target.value)}
                      placeholder="Enter prescribed medicine and dosage..."
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 resize-none"
                      rows="3"
                    />
                  </div>
                  <button
                    onClick={handleSaveRecord}
                    className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                  >
                    Save Record
                  </button>
                </div>
              </div>

              {/* Patient Records History */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Medical Records
                </h2>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {records.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No records yet</p>
                  ) : (
                    records.map((record) => (
                      <div
                        key={record.id}
                        className="border-l-4 border-blue-600 bg-blue-50 p-4 rounded-lg"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-sm text-gray-600">
                            {record.date} at {record.time}
                          </span>
                        </div>
                        <div className="mb-2">
                          <p className="text-sm font-semibold text-gray-700">Issue:</p>
                          <p className="text-sm text-gray-600">{record.issue}</p>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-700">Medicine:</p>
                          <p className="text-sm text-gray-600">{record.medicine}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-md p-12 text-center">
              <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600">
                Select a patient to view details
              </h3>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MyPatients;
