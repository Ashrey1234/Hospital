import { useState, useEffect } from 'react';
import { Bell, Check, Trash2, Calendar, User, AlertCircle, CheckCircle, XCircle, Clock } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

function Notifications() {
  const { user, userRole } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadNotifications();
    const interval = setInterval(loadNotifications, 3000);
    return () => clearInterval(interval);
  }, [user, userRole]);

  const loadNotifications = () => {
    try {
      const allAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');
      const generatedNotifications = [];

      if (userRole === 'patient') {
        // Patient notifications
        const myAppointments = allAppointments.filter(apt => apt.patientId === user.id);
        
        myAppointments.forEach(apt => {
          if (apt.status === 'confirmed') {
            generatedNotifications.push({
              id: `confirmed-${apt.id}`,
              type: 'success',
              title: 'Appointment Confirmed',
              message: `Your appointment with Dr. ${apt.doctorName} on ${apt.date} at ${apt.time} has been confirmed.`,
              time: apt.updatedAt || apt.createdAt,
              read: false,
              appointmentId: apt.id
            });
          } else if (apt.status === 'cancelled') {
            generatedNotifications.push({
              id: `cancelled-${apt.id}`,
              type: 'error',
              title: 'Appointment Cancelled',
              message: `Your appointment with Dr. ${apt.doctorName} on ${apt.date} has been cancelled.`,
              time: apt.updatedAt || apt.createdAt,
              read: false,
              appointmentId: apt.id
            });
          } else if (apt.status === 'pending') {
            generatedNotifications.push({
              id: `pending-${apt.id}`,
              type: 'info',
              title: 'Appointment Pending',
              message: `Your appointment request with Dr. ${apt.doctorName} is awaiting confirmation.`,
              time: apt.createdAt,
              read: false,
              appointmentId: apt.id
            });
          }
        });
      } else if (userRole === 'doctor') {
        // Doctor notifications
        const myAppointments = allAppointments.filter(apt => apt.doctorId === user.id);
        
        myAppointments.forEach(apt => {
          if (apt.status === 'pending') {
            generatedNotifications.push({
              id: `request-${apt.id}`,
              type: 'warning',
              title: 'New Appointment Request',
              message: `${apt.patientName} has requested an appointment on ${apt.date} at ${apt.time}.`,
              time: apt.createdAt,
              read: false,
              appointmentId: apt.id
            });
          } else if (apt.status === 'confirmed') {
            generatedNotifications.push({
              id: `upcoming-${apt.id}`,
              type: 'info',
              title: 'Upcoming Appointment',
              message: `Appointment with ${apt.patientName} on ${apt.date} at ${apt.time}.`,
              time: apt.updatedAt || apt.createdAt,
              read: false,
              appointmentId: apt.id
            });
          }
        });
      } else if (userRole === 'admin') {
        // Admin notifications
        const pendingCount = allAppointments.filter(a => a.status === 'pending').length;
        if (pendingCount > 0) {
          generatedNotifications.push({
            id: 'admin-pending',
            type: 'warning',
            title: 'Pending Appointments',
            message: `There are ${pendingCount} pending appointment(s) requiring attention.`,
            time: new Date().toISOString(),
            read: false
          });
        }

        const recentAppointments = allAppointments
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
          .slice(0, 5);

        recentAppointments.forEach(apt => {
          generatedNotifications.push({
            id: `admin-${apt.id}`,
            type: 'info',
            title: 'New Appointment',
            message: `${apt.patientName} booked with Dr. ${apt.doctorName} on ${apt.date}.`,
            time: apt.createdAt,
            read: false,
            appointmentId: apt.id
          });
        });
      }

      // Sort by time
      generatedNotifications.sort((a, b) => new Date(b.time) - new Date(a.time));
      setNotifications(generatedNotifications);
    } catch (error) {
      console.error('Error loading notifications:', error);
    }
  };

  const markAsRead = (notificationId) => {
    setNotifications(notifications.map(n => 
      n.id === notificationId ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (notificationId) => {
    setNotifications(notifications.filter(n => n.id !== notificationId));
  };

  const deleteAll = () => {
    if (confirm('Are you sure you want to delete all notifications?')) {
      setNotifications([]);
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-6 h-6 text-green-600" />;
      case 'error':
        return <XCircle className="w-6 h-6 text-red-600" />;
      case 'warning':
        return <AlertCircle className="w-6 h-6 text-yellow-600" />;
      default:
        return <Bell className="w-6 h-6 text-blue-600" />;
    }
  };

  const getIconBg = (type) => {
    switch (type) {
      case 'success':
        return 'bg-green-100';
      case 'error':
        return 'bg-red-100';
      case 'warning':
        return 'bg-yellow-100';
      default:
        return 'bg-blue-100';
    }
  };

  const formatTime = (timeString) => {
    const date = new Date(timeString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  const filteredNotifications = filter === 'all' 
    ? notifications 
    : filter === 'unread' 
    ? notifications.filter(n => !n.read)
    : notifications.filter(n => n.type === filter);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="p-8">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Notifications</h1>
            <p className="text-gray-600 mt-1">
              {unreadCount > 0 ? `You have ${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={markAllAsRead}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
            >
              <Check className="w-4 h-4" />
              Mark all read
            </button>
            <button
              onClick={deleteAll}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
            >
              <Trash2 className="w-4 h-4" />
              Clear all
            </button>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-xl shadow-md p-4 mb-6">
        <div className="flex gap-2 flex-wrap">
          {['all', 'unread', 'success', 'warning', 'error', 'info'].map((filterType) => (
            <button
              key={filterType}
              onClick={() => setFilter(filterType)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filter === filterType
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
              {filterType !== 'all' && (
                <span className="ml-2 bg-white bg-opacity-30 px-2 py-0.5 rounded-full text-xs">
                  {filterType === 'unread' 
                    ? notifications.filter(n => !n.read).length
                    : notifications.filter(n => n.type === filterType).length}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Notifications List */}
      {filteredNotifications.length === 0 ? (
        <div className="bg-white rounded-xl shadow-md p-12 text-center">
          <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No Notifications</h3>
          <p className="text-gray-500">
            {filter === 'all' 
              ? "You're all caught up! No notifications to show." 
              : `No ${filter} notifications.`}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`bg-white rounded-xl shadow-md hover:shadow-lg transition-all overflow-hidden ${
                !notification.read ? 'border-l-4 border-blue-600' : ''
              }`}
            >
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 ${getIconBg(notification.type)} rounded-full flex items-center justify-center flex-shrink-0`}>
                    {getIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800 text-lg">{notification.title}</h3>
                        <p className="text-gray-600 mt-1">{notification.message}</p>
                      </div>
                      {!notification.read && (
                        <span className="flex-shrink-0 w-3 h-3 bg-blue-600 rounded-full"></span>
                      )}
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-sm text-gray-500 flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {formatTime(notification.time)}
                      </span>
                      <div className="flex gap-2">
                        {!notification.read && (
                          <button
                            onClick={() => markAsRead(notification.id)}
                            className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1"
                          >
                            <Check className="w-4 h-4" />
                            Mark read
                          </button>
                        )}
                        <button
                          onClick={() => deleteNotification(notification.id)}
                          className="text-red-600 hover:text-red-700 text-sm font-medium flex items-center gap-1"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Notifications;
