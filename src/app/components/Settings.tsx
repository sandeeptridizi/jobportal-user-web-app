import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Screen } from '../App';
import { 
  Bell, 
  Lock, 
  Globe, 
  Eye, 
  Mail, 
  Smartphone, 
  Sparkles, 
  Shield, 
  Moon, 
  Sun, 
  Monitor,
  Download,
  Trash2,
  UserX,
  Clock,
  Briefcase,
  MapPin,
  DollarSign,
  Building2,
  Database,
  FileText,
  Zap
} from 'lucide-react';
import { useState } from 'react';

interface SettingsProps {
  navigateTo: (screen: Screen) => void;
}

export function Settings({ navigateTo }: SettingsProps) {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    jobAlerts: true,
    messageNotifications: true,
    applicationUpdates: true,
    weeklyDigest: false,
    profileVisibility: 'public',
    twoFactorAuth: false,
    language: 'english',
    theme: 'light',
    timezone: 'UTC-8',
    autoApply: false,
    showSalary: true,
    remoteOnly: false,
    emailFrequency: 'instant',
    jobTypes: ['full-time', 'part-time', 'contract'],
    dataSharing: true,
    analyticsTracking: true
  });

  const toggleSetting = (key: string) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key as keyof typeof prev]
    }));
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f6f6f6] to-[#ffffff]">
      <Sidebar currentScreen="settings" navigateTo={navigateTo} />
      
      <main className="flex-1 overflow-x-hidden">
        <TopBar navigateTo={navigateTo} />
        
        <div className="pt-20 px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <h1 className="text-[#000000] text-2xl sm:text-3xl lg:text-4xl">Settings</h1>
            <Sparkles className="w-6 h-6 text-[#FFC300] animate-pulse" />
          </div>
          <p className="text-[#6f6f6f]">Customize your AI-powered job portal experience</p>
        </div>

        <div className="space-y-6">
          {/* Notifications */}
          <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center shadow-lg">
                <Bell className="w-5 h-5 text-[#023047]" />
              </div>
              <h3 className="text-[#000000]">Notifications</h3>
            </div>

            <div className="space-y-4">
              {[
                { key: 'emailNotifications', icon: Mail, title: 'Email Notifications', desc: 'Receive email updates about your applications' },
                { key: 'pushNotifications', icon: Smartphone, title: 'Push Notifications', desc: 'Get push notifications on your device' },
                { key: 'jobAlerts', icon: Bell, title: 'Job Alerts', desc: 'Receive AI-matched job recommendations' },
                { key: 'messageNotifications', icon: Mail, title: 'Message Notifications', desc: 'Get notified about new messages' },
                { key: 'applicationUpdates', icon: FileText, title: 'Application Updates', desc: 'Updates on your application status' },
                { key: 'weeklyDigest', icon: Clock, title: 'Weekly Digest', desc: 'Get a weekly summary of opportunities' }
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="flex items-center justify-between py-4 border-b border-[#d3d3d3]/30 last:border-0">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#f6f6f6] to-white rounded-xl flex items-center justify-center border border-[#d3d3d3]/30">
                        <Icon className="w-5 h-5 text-[#6f6f6f]" />
                      </div>
                      <div>
                        <p className="text-[#000000] font-medium">{item.title}</p>
                        <p className="text-[#6f6f6f] text-sm">{item.desc}</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings[item.key as keyof typeof settings] as boolean}
                        onChange={() => toggleSetting(item.key)}
                        className="sr-only peer"
                      />
                      <div className="w-14 h-7 bg-[#d3d3d3] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-[#d3d3d3] after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-[#FFC300] peer-checked:to-[#ffdd57] shadow-inner"></div>
                    </label>
                  </div>
                );
              })}
            </div>

            {/* Email Frequency */}
            <div className="mt-6 pt-6 border-t border-[#d3d3d3]/30">
              <label className="block text-[#000000] mb-3 font-medium">Email Frequency</label>
              <select
                value={settings.emailFrequency}
                onChange={(e) => setSettings({ ...settings, emailFrequency: e.target.value })}
                className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
              >
                <option value="instant">Instant - As they happen</option>
                <option value="daily">Daily Digest - Once per day</option>
                <option value="weekly">Weekly Digest - Once per week</option>
                <option value="never">Never - Turn off emails</option>
              </select>
            </div>
          </div>

          {/* Privacy */}
          <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-[#023047] to-[#034563] rounded-xl flex items-center justify-center shadow-lg">
                <Eye className="w-5 h-5 text-[#FFC300]" />
              </div>
              <h3 className="text-[#000000]">Privacy</h3>
            </div>

            <div>
              <label className="block text-[#000000] mb-3 font-medium">Profile Visibility</label>
              <select
                value={settings.profileVisibility}
                onChange={(e) => setSettings({ ...settings, profileVisibility: e.target.value })}
                className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
              >
                <option value="public">Public - Visible to everyone</option>
                <option value="recruiters">Recruiters Only - AI-verified recruiters</option>
                <option value="private">Private - Only visible to you</option>
              </select>
              <p className="text-[#6f6f6f] text-sm mt-2 flex items-center gap-2">
                <Sparkles className="w-3 h-3 text-[#FFC300]" />
                AI helps match you with verified recruiters
              </p>
            </div>
          </div>

          {/* Security */}
          <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center shadow-lg">
                <Lock className="w-5 h-5 text-[#023047]" />
              </div>
              <h3 className="text-[#000000]">Security</h3>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between py-4 border-b border-[#d3d3d3]/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#f6f6f6] to-white rounded-xl flex items-center justify-center border border-[#d3d3d3]/30">
                    <Shield className="w-5 h-5 text-[#6f6f6f]" />
                  </div>
                  <div>
                    <p className="text-[#000000] font-medium">Two-Factor Authentication</p>
                    <p className="text-[#6f6f6f] text-sm">Add an extra layer of AI-powered security</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.twoFactorAuth}
                    onChange={() => toggleSetting('twoFactorAuth')}
                    className="sr-only peer"
                  />
                  <div className="w-14 h-7 bg-[#d3d3d3] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-[#d3d3d3] after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-[#FFC300] peer-checked:to-[#ffdd57] shadow-inner"></div>
                </label>
              </div>

              <button className="w-full py-3 bg-gradient-to-r from-[#f6f6f6] to-white text-[#000000] border-2 border-[#d3d3d3] rounded-xl hover:border-[#023047] hover:shadow-lg transition-all font-medium">
                Change Password
              </button>
            </div>
          </div>

          {/* Appearance */}
          <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-[#023047] to-[#034563] rounded-xl flex items-center justify-center shadow-lg">
                <Monitor className="w-5 h-5 text-[#FFC300]" />
              </div>
              <h3 className="text-[#000000]">Appearance</h3>
            </div>

            <div>
              <label className="block text-[#000000] mb-3 font-medium">Theme</label>
              <div className="grid grid-cols-3 gap-3 mb-4">
                {[
                  { value: 'light', icon: Sun, label: 'Light' },
                  { value: 'dark', icon: Moon, label: 'Dark' },
                  { value: 'auto', icon: Monitor, label: 'Auto' }
                ].map((theme) => {
                  const Icon = theme.icon;
                  return (
                    <button
                      key={theme.value}
                      onClick={() => setSettings({ ...settings, theme: theme.value })}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        settings.theme === theme.value
                          ? 'border-[#FFC300] bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 shadow-lg'
                          : 'border-[#d3d3d3] hover:border-[#023047]'
                      }`}
                    >
                      <Icon className={`w-6 h-6 mx-auto mb-2 ${
                        settings.theme === theme.value ? 'text-[#FFC300]' : 'text-[#6f6f6f]'
                      }`} />
                      <p className={`text-sm font-medium ${
                        settings.theme === theme.value ? 'text-[#000000]' : 'text-[#6f6f6f]'
                      }`}>{theme.label}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Preferences */}
          <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-[#023047] to-[#034563] rounded-xl flex items-center justify-center shadow-lg">
                <Globe className="w-5 h-5 text-[#FFC300]" />
              </div>
              <h3 className="text-[#000000]">Preferences</h3>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-[#000000] mb-3 font-medium">Language</label>
                <select
                  value={settings.language}
                  onChange={(e) => setSettings({ ...settings, language: e.target.value })}
                  className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                >
                  <option value="english">English</option>
                  <option value="spanish">Spanish</option>
                  <option value="french">French</option>
                  <option value="german">German</option>
                  <option value="hindi">Hindi</option>
                  <option value="chinese">Chinese</option>
                  <option value="japanese">Japanese</option>
                </select>
              </div>

              <div>
                <label className="block text-[#000000] mb-3 font-medium">Time Zone</label>
                <select
                  value={settings.timezone}
                  onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
                  className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                >
                  <option value="UTC-12">UTC-12:00 (Baker Island)</option>
                  <option value="UTC-8">UTC-08:00 (Pacific Time)</option>
                  <option value="UTC-5">UTC-05:00 (Eastern Time)</option>
                  <option value="UTC+0">UTC+00:00 (London)</option>
                  <option value="UTC+1">UTC+01:00 (Paris)</option>
                  <option value="UTC+5:30">UTC+05:30 (India)</option>
                  <option value="UTC+8">UTC+08:00 (Singapore)</option>
                  <option value="UTC+9">UTC+09:00 (Tokyo)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Job Preferences */}
          <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center shadow-lg">
                <Briefcase className="w-5 h-5 text-[#023047]" />
              </div>
              <h3 className="text-[#000000]">Job Preferences</h3>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between py-4 border-b border-[#d3d3d3]/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#f6f6f6] to-white rounded-xl flex items-center justify-center border border-[#d3d3d3]/30">
                    <Zap className="w-5 h-5 text-[#6f6f6f]" />
                  </div>
                  <div>
                    <p className="text-[#000000] font-medium">AI Auto-Apply</p>
                    <p className="text-[#6f6f6f] text-sm">Let AI apply to matched jobs automatically</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.autoApply}
                    onChange={() => toggleSetting('autoApply')}
                    className="sr-only peer"
                  />
                  <div className="w-14 h-7 bg-[#d3d3d3] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-[#d3d3d3] after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-[#FFC300] peer-checked:to-[#ffdd57] shadow-inner"></div>
                </label>
              </div>

              <div className="flex items-center justify-between py-4 border-b border-[#d3d3d3]/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#f6f6f6] to-white rounded-xl flex items-center justify-center border border-[#d3d3d3]/30">
                    <DollarSign className="w-5 h-5 text-[#6f6f6f]" />
                  </div>
                  <div>
                    <p className="text-[#000000] font-medium">Show Salary</p>
                    <p className="text-[#6f6f6f] text-sm">Display expected salary on your profile</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.showSalary}
                    onChange={() => toggleSetting('showSalary')}
                    className="sr-only peer"
                  />
                  <div className="w-14 h-7 bg-[#d3d3d3] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-[#d3d3d3] after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-[#FFC300] peer-checked:to-[#ffdd57] shadow-inner"></div>
                </label>
              </div>

              <div className="flex items-center justify-between py-4 border-b border-[#d3d3d3]/30 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#f6f6f6] to-white rounded-xl flex items-center justify-center border border-[#d3d3d3]/30">
                    <MapPin className="w-5 h-5 text-[#6f6f6f]" />
                  </div>
                  <div>
                    <p className="text-[#000000] font-medium">Remote Jobs Only</p>
                    <p className="text-[#6f6f6f] text-sm">Show only remote work opportunities</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.remoteOnly}
                    onChange={() => toggleSetting('remoteOnly')}
                    className="sr-only peer"
                  />
                  <div className="w-14 h-7 bg-[#d3d3d3] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-[#d3d3d3] after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-[#FFC300] peer-checked:to-[#ffdd57] shadow-inner"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Data & Privacy */}
          <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-[#023047] to-[#034563] rounded-xl flex items-center justify-center shadow-lg">
                <Database className="w-5 h-5 text-[#FFC300]" />
              </div>
              <h3 className="text-[#000000]">Data & Privacy</h3>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between py-4 border-b border-[#d3d3d3]/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#f6f6f6] to-white rounded-xl flex items-center justify-center border border-[#d3d3d3]/30">
                    <Building2 className="w-5 h-5 text-[#6f6f6f]" />
                  </div>
                  <div>
                    <p className="text-[#000000] font-medium">Share Profile with Partners</p>
                    <p className="text-[#6f6f6f] text-sm">Allow verified partners to view your profile</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.dataSharing}
                    onChange={() => toggleSetting('dataSharing')}
                    className="sr-only peer"
                  />
                  <div className="w-14 h-7 bg-[#d3d3d3] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-[#d3d3d3] after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-[#FFC300] peer-checked:to-[#ffdd57] shadow-inner"></div>
                </label>
              </div>

              <div className="flex items-center justify-between py-4 border-b border-[#d3d3d3]/30 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#f6f6f6] to-white rounded-xl flex items-center justify-center border border-[#d3d3d3]/30">
                    <Sparkles className="w-5 h-5 text-[#6f6f6f]" />
                  </div>
                  <div>
                    <p className="text-[#000000] font-medium">Analytics Tracking</p>
                    <p className="text-[#6f6f6f] text-sm">Help improve AI recommendations</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.analyticsTracking}
                    onChange={() => toggleSetting('analyticsTracking')}
                    className="sr-only peer"
                  />
                  <div className="w-14 h-7 bg-[#d3d3d3] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-[#d3d3d3] after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-[#FFC300] peer-checked:to-[#ffdd57] shadow-inner"></div>
                </label>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <button className="w-full py-3 bg-gradient-to-r from-[#f6f6f6] to-white text-[#000000] border-2 border-[#d3d3d3] rounded-xl hover:border-[#023047] hover:shadow-lg transition-all font-medium flex items-center justify-center gap-2">
                <Download className="w-4 h-4" />
                Download My Data
              </button>
              <button className="w-full py-3 bg-gradient-to-r from-[#f6f6f6] to-white text-[#000000] border-2 border-[#d3d3d3] rounded-xl hover:border-[#023047] hover:shadow-lg transition-all font-medium flex items-center justify-center gap-2">
                <Trash2 className="w-4 h-4" />
                Clear Cache & Cookies
              </button>
            </div>
          </div>

          {/* Account Management */}
          <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg">
                <UserX className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-[#000000]">Account Management</h3>
            </div>

            <div className="space-y-3">
              <button className="w-full py-3 bg-gradient-to-r from-[#f6f6f6] to-white text-[#000000] border-2 border-[#d3d3d3] rounded-xl hover:border-[#023047] hover:shadow-lg transition-all font-medium">
                Deactivate Account Temporarily
              </button>
              <button className="w-full py-3 bg-gradient-to-r from-red-50 to-red-100 text-red-600 border-2 border-red-300 rounded-xl hover:border-red-500 hover:shadow-lg transition-all font-medium">
                Delete Account Permanently
              </button>
              <p className="text-[#6f6f6f] text-xs text-center mt-2">
                ⚠️ Account deletion is permanent and cannot be undone
              </p>
            </div>
          </div>

          {/* AI Features Info */}
          <div className="bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 rounded-2xl p-6 border border-[#FFC300]/20">
            <div className="flex items-start gap-4">
              <Sparkles className="w-6 h-6 text-[#FFC300] flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-[#000000] font-medium mb-2">AI-Powered Experience</h4>
                <p className="text-[#6f6f6f] text-sm">
                  Your settings help our AI provide better job matches and personalized recommendations. 
                  All your data is encrypted and secure.
                </p>
              </div>
            </div>
          </div>
          </div>
        </div>
      </main>
    </div>
  );
}