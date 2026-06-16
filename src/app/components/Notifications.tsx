import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Screen } from '../App';
import { 
  Bell, 
  Briefcase, 
  MessageSquare, 
  Star, 
  Users, 
  CheckCircle, 
  X,
  Clock,
  Sparkles,
  TrendingUp,
  Award,
  Calendar
} from 'lucide-react';
import { useState } from 'react';

interface NotificationsProps {
  navigateTo: (screen: Screen) => void;
}

type NotificationType = 'job' | 'application' | 'message' | 'system' | 'achievement';

interface Notification {
  id: number;
  type: NotificationType;
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  actionable?: boolean;
  actionText?: string;
}

export function Notifications({ navigateTo }: NotificationsProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'unread'>('all');
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: 'job',
      title: 'New Job Match',
      message: 'Senior Frontend Developer at TechCorp matches your profile with 95% compatibility',
      time: '5 minutes ago',
      isRead: false,
      actionable: true,
      actionText: 'View Job'
    },
    {
      id: 2,
      type: 'application',
      title: 'Application Status Updated',
      message: 'Your application for UI/UX Designer at DesignHub has been shortlisted',
      time: '1 hour ago',
      isRead: false,
      actionable: true,
      actionText: 'View Details'
    },
    {
      id: 3,
      type: 'message',
      title: 'New Message',
      message: 'Sarah Johnson from Google sent you a message regarding your application',
      time: '2 hours ago',
      isRead: false,
      actionable: true,
      actionText: 'Read Message'
    },
    {
      id: 4,
      type: 'achievement',
      title: 'Profile Strength Increased',
      message: 'Great job! Your profile is now 85% complete. Add certifications to reach 100%',
      time: '3 hours ago',
      isRead: true,
      actionable: true,
      actionText: 'Complete Profile'
    },
    {
      id: 5,
      type: 'job',
      title: 'Job Alert',
      message: '12 new jobs matching your preferences have been posted',
      time: '5 hours ago',
      isRead: true,
      actionable: true,
      actionText: 'Browse Jobs'
    },
    {
      id: 6,
      type: 'system',
      title: 'Resume Builder Available',
      message: 'Create a professional resume with our AI-powered builder',
      time: '1 day ago',
      isRead: true,
      actionable: true,
      actionText: 'Build Resume'
    },
    {
      id: 7,
      type: 'application',
      title: 'Interview Scheduled',
      message: 'Your interview with Microsoft is scheduled for Dec 10, 2025 at 2:00 PM',
      time: '1 day ago',
      isRead: true,
      actionable: true,
      actionText: 'Add to Calendar'
    },
    {
      id: 8,
      type: 'achievement',
      title: 'Skill Assessment Completed',
      message: 'You scored 92% on React.js assessment. Certificate added to your profile',
      time: '2 days ago',
      isRead: true,
      actionable: true,
      actionText: 'View Certificate'
    },
    {
      id: 9,
      type: 'job',
      title: 'Application Deadline Reminder',
      message: 'Deadline for Full Stack Developer at Amazon is in 2 days',
      time: '2 days ago',
      isRead: true,
      actionable: true,
      actionText: 'Apply Now'
    },
    {
      id: 10,
      type: 'message',
      title: 'New Connection Request',
      message: 'John Doe wants to connect with you on the platform',
      time: '3 days ago',
      isRead: true,
      actionable: true,
      actionText: 'Accept'
    }
  ]);

  const getNotificationIcon = (type: NotificationType) => {
    switch (type) {
      case 'job':
        return <Briefcase className="w-5 h-5" />;
      case 'application':
        return <Star className="w-5 h-5" />;
      case 'message':
        return <MessageSquare className="w-5 h-5" />;
      case 'achievement':
        return <Award className="w-5 h-5" />;
      case 'system':
        return <Bell className="w-5 h-5" />;
      default:
        return <Bell className="w-5 h-5" />;
    }
  };

  const getNotificationColor = (type: NotificationType) => {
    switch (type) {
      case 'job':
        return 'from-[#023047] to-[#034563]';
      case 'application':
        return 'from-[#FFC300] to-[#ffdd57]';
      case 'message':
        return 'from-blue-500 to-blue-600';
      case 'achievement':
        return 'from-green-500 to-green-600';
      case 'system':
        return 'from-[#6f6f6f] to-[#8f8f8f]';
      default:
        return 'from-[#6f6f6f] to-[#8f8f8f]';
    }
  };

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, isRead: true } : notif
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, isRead: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter(notif => notif.id !== id));
  };

  const filteredNotifications = activeTab === 'unread' 
    ? notifications.filter(n => !n.isRead)
    : notifications;

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f6f6f6] to-[#ffffff]">
      <Sidebar currentScreen="dashboard" navigateTo={navigateTo} />
      
      <main className="flex-1 overflow-x-hidden">
        <TopBar navigateTo={navigateTo} />
        
        <div className="pt-20 px-4 sm:px-6 lg:px-8 pb-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <h1 className="text-[#000000] text-2xl sm:text-3xl lg:text-4xl">Notifications</h1>
                <Sparkles className="w-6 h-6 text-[#FFC300] animate-pulse" />
                {unreadCount > 0 && (
                  <span className="px-3 py-1 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-full text-sm">
                    {unreadCount} new
                  </span>
                )}
              </div>
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="px-4 py-2 text-[#023047] hover:bg-[#023047]/5 rounded-xl transition-all flex items-center gap-2 border-2 border-[#023047]"
                >
                  <CheckCircle className="w-4 h-4" />
                  Mark all as read
                </button>
              )}
            </div>
            <p className="text-[#6f6f6f]">Stay updated with your job search and applications</p>
          </div>

          {/* Tabs */}
          <div className="mb-6 bg-white rounded-2xl p-2 shadow-xl border border-[#d3d3d3]/30 inline-flex">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-6 py-2.5 rounded-xl transition-all ${
                activeTab === 'all'
                  ? 'bg-gradient-to-r from-[#023047] to-[#034563] text-white shadow-lg'
                  : 'text-[#6f6f6f] hover:bg-[#f6f6f6]'
              }`}
            >
              All Notifications ({notifications.length})
            </button>
            <button
              onClick={() => setActiveTab('unread')}
              className={`px-6 py-2.5 rounded-xl transition-all flex items-center gap-2 ${
                activeTab === 'unread'
                  ? 'bg-gradient-to-r from-[#023047] to-[#034563] text-white shadow-lg'
                  : 'text-[#6f6f6f] hover:bg-[#f6f6f6]'
              }`}
            >
              Unread
              {unreadCount > 0 && (
                <span className={`px-2 py-0.5 rounded-full text-xs ${
                  activeTab === 'unread' ? 'bg-white text-[#023047]' : 'bg-red-500 text-white'
                }`}>
                  {unreadCount}
                </span>
              )}
            </button>
          </div>

          {/* Notifications List */}
          <div className="space-y-4">
            {filteredNotifications.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 shadow-xl border border-[#d3d3d3]/30 text-center">
                <Bell className="w-16 h-16 text-[#d3d3d3] mx-auto mb-4" />
                <h3 className="text-[#000000] text-xl mb-2">No {activeTab === 'unread' ? 'Unread' : ''} Notifications</h3>
                <p className="text-[#6f6f6f]">
                  {activeTab === 'unread' 
                    ? "You're all caught up! No unread notifications at the moment."
                    : "You don't have any notifications yet."}
                </p>
              </div>
            ) : (
              filteredNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`bg-white rounded-2xl p-6 shadow-xl border-2 transition-all hover:shadow-2xl group ${
                    notification.isRead 
                      ? 'border-[#d3d3d3]/30' 
                      : 'border-[#FFC300]/50 bg-gradient-to-r from-[#FFC300]/5 to-transparent'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${getNotificationColor(notification.type)} flex items-center justify-center text-white flex-shrink-0`}>
                      {getNotificationIcon(notification.type)}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div className="flex-1">
                          <h3 className={`text-[#000000] mb-1 ${!notification.isRead ? 'font-semibold' : ''}`}>
                            {notification.title}
                          </h3>
                          <p className="text-[#6f6f6f] text-sm">{notification.message}</p>
                        </div>
                        
                        {/* Delete Button */}
                        <button
                          onClick={() => deleteNotification(notification.id)}
                          className="opacity-0 group-hover:opacity-100 p-2 text-[#6f6f6f] hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                          title="Delete notification"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between gap-4 mt-3">
                        <div className="flex items-center gap-2 text-[#6f6f6f] text-xs">
                          <Clock className="w-3.5 h-3.5" />
                          {notification.time}
                        </div>

                        <div className="flex items-center gap-2">
                          {!notification.isRead && (
                            <button
                              onClick={() => markAsRead(notification.id)}
                              className="px-3 py-1.5 text-[#023047] hover:bg-[#023047]/5 rounded-lg transition-all text-xs border border-[#023047]"
                            >
                              Mark as read
                            </button>
                          )}
                          {notification.actionable && (
                            <button className="px-3 py-1.5 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] rounded-lg hover:shadow-lg hover:shadow-[#FFC300]/30 transition-all text-xs font-medium">
                              {notification.actionText}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Stats */}
          {notifications.length > 0 && (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#023047] to-[#034563] flex items-center justify-center text-white">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[#6f6f6f] text-sm">Job Alerts</p>
                    <p className="text-[#000000] text-xl">{notifications.filter(n => n.type === 'job').length}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#FFC300] to-[#ffdd57] flex items-center justify-center text-[#000000]">
                    <Star className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[#6f6f6f] text-sm">Applications</p>
                    <p className="text-[#000000] text-xl">{notifications.filter(n => n.type === 'application').length}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center text-white">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[#6f6f6f] text-sm">Messages</p>
                    <p className="text-[#000000] text-xl">{notifications.filter(n => n.type === 'message').length}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-500 to-green-600 flex items-center justify-center text-white">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[#6f6f6f] text-sm">Achievements</p>
                    <p className="text-[#000000] text-xl">{notifications.filter(n => n.type === 'achievement').length}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
