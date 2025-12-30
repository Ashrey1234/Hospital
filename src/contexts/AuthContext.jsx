import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

// Helper function to generate UUID
const generateUUID = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

// Fixed Admin Credentials
const ADMIN_EMAIL = 'admin@healthcare.com';
const ADMIN_PASSWORD = 'Admin@123';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = () => {
    try {
      const storedUser = localStorage.getItem('currentUser');
      const storedRole = localStorage.getItem('userRole');
      
      if (storedUser && storedRole) {
        setUser(JSON.parse(storedUser));
        setUserRole(storedRole);
      }
    } catch (error) {
      console.error('Auth check error:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      // Check if admin login
      if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        const userData = { 
          email: ADMIN_EMAIL, 
          id: 'admin-001',
          name: 'System Administrator' 
        };
        
        setUser(userData);
        setUserRole('admin');
        localStorage.setItem('currentUser', JSON.stringify(userData));
        localStorage.setItem('userRole', 'admin');
        
        return { success: true };
      }

      // Check doctors (email must end with @healthcare.com)
      const doctors = JSON.parse(localStorage.getItem('doctors') || '[]');
      const doctor = doctors.find(d => d.email === email && d.password === password);
      
      if (doctor) {
        if (!email.endsWith('@healthcare.com')) {
          return { success: false, error: 'Doctor email must be @healthcare.com' };
        }
        
        const userData = { 
          email: doctor.email, 
          id: doctor.id, // Make sure this is the UUID from doctor record
          name: doctor.name 
        };
        
        setUser(userData);
        setUserRole('doctor');
        localStorage.setItem('currentUser', JSON.stringify(userData));
        localStorage.setItem('userRole', 'doctor');
        
        console.log('Doctor logged in with ID:', doctor.id); // Debug log
        
        return { success: true };
      }

      // Check patients
      const patients = JSON.parse(localStorage.getItem('patients') || '[]');
      const patient = patients.find(p => p.email === email && p.password === password);
      
      if (patient) {
        const userData = { 
          email: patient.email, 
          id: patient.id,
          name: patient.name 
        };
        
        setUser(userData);
        setUserRole('patient');
        localStorage.setItem('currentUser', JSON.stringify(userData));
        localStorage.setItem('userRole', 'patient');
        
        return { success: true };
      }
      
      return { success: false, error: 'Invalid email or password' };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Login failed. Please try again.' };
    }
  };

  const registerPatient = async (patientData) => {
    try {
      const patients = JSON.parse(localStorage.getItem('patients') || '[]');
      
      // Check if email already exists
      if (patients.some(p => p.email === patientData.email)) {
        return { success: false, error: 'Email already registered' };
      }

      const newPatient = {
        ...patientData,
        id: generateUUID(),
        createdAt: new Date().toISOString()
      };

      patients.push(newPatient);
      localStorage.setItem('patients', JSON.stringify(patients));
      
      return { success: true, message: 'Registration successful! You can now login.' };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: 'Registration failed. Please try again.' };
    }
  };

  const logout = () => {
    setUser(null);
    setUserRole(null);
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userRole');
    sessionStorage.clear();
  };

  const value = {
    user,
    userRole,
    loading,
    login,
    logout,
    registerPatient
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
