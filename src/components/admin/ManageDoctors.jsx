import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Search, AlertTriangle, UserCog } from 'lucide-react';

function ManageDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [doctorToDelete, setDoctorToDelete] = useState(null);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [showCredentialsModal, setShowCredentialsModal] = useState(false);
  const [newDoctorCredentials, setNewDoctorCredentials] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    specialization: '',
    phone: '',
    experience: '',
    qualification: ''
  });

  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = () => {
    const storedDoctors = JSON.parse(localStorage.getItem('doctors') || '[]');
    setDoctors(storedDoctors);
  };

  const generateUUID = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  };

  const generateDoctorCredentials = (name) => {
    const emailName = name.toLowerCase().replace(/\s+/g, '.');
    const email = `${emailName}@healthcare.com`;
    const password = `Doc${Math.random().toString(36).slice(-8)}`;
    return { email, password };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const storedDoctors = JSON.parse(localStorage.getItem('doctors') || '[]');
    
    if (editingDoctor) {
      const updatedDoctors = storedDoctors.map(doc => 
        doc.id === editingDoctor.id ? { ...formData, id: editingDoctor.id } : doc
      );
      localStorage.setItem('doctors', JSON.stringify(updatedDoctors));
      loadDoctors();
      handleCloseModal();
    } else {
      // Generate credentials for new doctor
      const credentials = generateDoctorCredentials(formData.name);
      const newDoctor = {
        ...formData,
        email: credentials.email,
        password: credentials.password,
        id: generateUUID(),
        createdAt: new Date().toISOString()
      };
      storedDoctors.push(newDoctor);
      localStorage.setItem('doctors', JSON.stringify(storedDoctors));
      
      // Show credentials modal
      setNewDoctorCredentials({
        name: formData.name,
        email: credentials.email,
        password: credentials.password
      });
      setShowCredentialsModal(true);
      
      loadDoctors();
      handleCloseModal();
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  const handleEdit = (doctor) => {
    setEditingDoctor(doctor);
    setFormData(doctor);
    setIsModalOpen(true);
  };

  const handleDelete = (doctor) => {
    setDoctorToDelete(doctor);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (doctorToDelete) {
      const storedDoctors = JSON.parse(localStorage.getItem('doctors') || '[]');
      const updatedDoctors = storedDoctors.filter(doc => doc.id !== doctorToDelete.id);
      localStorage.setItem('doctors', JSON.stringify(updatedDoctors));
      loadDoctors();
    }
    setIsDeleteModalOpen(false);
    setDoctorToDelete(null);
  };

  const cancelDelete = () => {
    setIsDeleteModalOpen(false);
    setDoctorToDelete(null);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingDoctor(null);
    setFormData({
      name: '',
      email: '',
      password: '',
      specialization: '',
      phone: '',
      experience: '',
      qualification: ''
    });
  };

  const filteredDoctors = doctors.filter(doctor =>
    doctor.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialization?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8">
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Manage Doctors</h1>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            <Plus className="w-5 h-5" />
            Add Doctor
          </button>
        </div>

        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search doctors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Name</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Specialization</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Email</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Phone</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Experience</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredDoctors.map((doctor) => (
                <tr key={doctor.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-800">{doctor.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{doctor.specialization}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{doctor.email}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{doctor.phone}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{doctor.experience} years</td>
                  <td className="px-4 py-3 text-sm">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(doctor)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(doctor)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md animate-fade-in">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">Delete Doctor</h2>
                <p className="text-sm text-gray-600">This action cannot be undone</p>
              </div>
            </div>
            <p className="text-gray-700 mb-6">
              Are you sure you want to delete <strong>{doctorToDelete?.name}</strong>? 
              All associated data will be permanently removed.
            </p>
            <div className="flex gap-3">
              <button
                onClick={cancelDelete}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">
              {editingDoctor ? 'Edit Doctor' : 'Add New Doctor'}
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
                
                {editingDoctor && (
                  <>
                    <input
                      type="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 bg-gray-50"
                      readOnly
                    />
                    <input
                      type="text"
                      placeholder="Password"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </>
                )}
                
                <input
                  type="text"
                  placeholder="Specialization"
                  value={formData.specialization}
                  onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
                <input
                  type="number"
                  placeholder="Experience (years)"
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
                <input
                  type="text"
                  placeholder="Qualification"
                  value={formData.qualification}
                  onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
                
                {!editingDoctor && (
                  <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg">
                    <p className="text-sm text-blue-800">
                      <strong>Note:</strong> Email (@healthcare.com) and password will be auto-generated and displayed after creation.
                    </p>
                  </div>
                )}
              </div>
              <div className="flex gap-2 mt-6">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  {editingDoctor ? 'Update' : 'Add'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Credentials Display Modal */}
      {showCredentialsModal && newDoctorCredentials && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60]">
          <div className="bg-white rounded-xl p-6 w-full max-w-md animate-fade-in mx-4">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <UserCog className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Doctor Added Successfully!</h2>
              <p className="text-sm text-gray-600 mt-2">Please save these credentials and share with the doctor</p>
            </div>

            <div className="space-y-4 bg-gray-50 rounded-lg p-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Doctor Name</label>
                <div className="flex items-center justify-between bg-white px-3 py-2 rounded border">
                  <span className="text-gray-800 font-medium">{newDoctorCredentials.name}</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Email (Username)</label>
                <div className="flex items-center justify-between bg-white px-3 py-2 rounded border">
                  <span className="text-gray-800 font-mono text-sm">{newDoctorCredentials.email}</span>
                  <button
                    onClick={() => copyToClipboard(newDoctorCredentials.email)}
                    className="text-blue-600 hover:text-blue-700 text-xs font-medium ml-2"
                  >
                    Copy
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Password</label>
                <div className="flex items-center justify-between bg-white px-3 py-2 rounded border">
                  <span className="text-gray-800 font-mono text-sm">{newDoctorCredentials.password}</span>
                  <button
                    onClick={() => copyToClipboard(newDoctorCredentials.password)}
                    className="text-blue-600 hover:text-blue-700 text-xs font-medium ml-2"
                  >
                    Copy
                  </button>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded p-3 mt-4">
                <p className="text-xs text-yellow-800">
                  <strong>⚠️ Important:</strong> These credentials will not be shown again. Please save them securely.
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                setShowCredentialsModal(false);
                setNewDoctorCredentials(null);
              }}
              className="w-full mt-6 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              I've Saved the Credentials
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ManageDoctors;