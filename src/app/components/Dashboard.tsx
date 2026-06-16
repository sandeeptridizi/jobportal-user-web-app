import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Screen } from '../App';
import { Briefcase, Building2, FileCheck, Target, TrendingUp, Clock, Sparkles, ArrowRight, Zap, Award, Video, Calendar, CheckCircle2 } from 'lucide-react';

interface DashboardProps {
  navigateTo: (screen: Screen) => void;
}

export function Dashboard({ navigateTo }: DashboardProps) {
  const stats = [
    { 
      icon: Briefcase, 
      label: 'Applications', 
      value: '24', 
      change: '+12% this week', 
      gradient: 'from-[#FFC300] to-[#ffdd57]',
      iconBg: 'bg-[#000000]'
    },
    { 
      icon: Target, 
      label: 'AI Matches', 
      value: '12', 
      change: '+23% this week', 
      gradient: 'from-[#023047] to-[#034563]',
      iconBg: 'bg-[#FFC300]'
    },
    { 
      icon: Building2, 
      label: 'Companies', 
      value: '18', 
      change: '+8% this week', 
      gradient: 'from-[#6f6f6f] to-[#000000]',
      iconBg: 'bg-[#FFC300]'
    },
    { 
      icon: FileCheck, 
      label: 'Interviews', 
      value: '5', 
      change: '+5 scheduled', 
      gradient: 'from-[#FFC300] to-[#ffdd57]',
      iconBg: 'bg-[#000000]'
    },
  ];

  const recentApplications = [
    { 
      company: 'TechCorp Inc.', 
      position: 'Senior Frontend Developer', 
      date: '2 days ago', 
      status: 'Under Review',
      match: 95,
      logo: 'TC',
      interviewRounds: { current: 0, total: 3 }
    },
    { 
      company: 'DesignHub', 
      position: 'UX/UI Designer', 
      date: '3 days ago', 
      status: 'Interview',
      match: 88,
      logo: 'DH',
      interviewRounds: { current: 1, total: 3 },
      onlineInterview: {
        date: '2024-12-18',
        time: '02:00 PM',
        platform: 'Google Meet',
        link: 'https://meet.google.com/abc-defg-hij'
      }
    },
    { 
      company: 'StartupXYZ', 
      position: 'Full Stack Engineer', 
      date: '5 days ago', 
      status: 'Applied',
      match: 92,
      logo: 'SX',
      interviewRounds: { current: 0, total: 4 }
    },
  ];

  const aiMatches = [
    { 
      company: 'InnovateCo', 
      position: 'Product Manager', 
      match: 95, 
      salary: '$130k - $170k',
      skills: ['Strategy', 'Agile', 'Leadership']
    },
    { 
      company: 'CloudTech', 
      position: 'DevOps Engineer', 
      match: 92, 
      salary: '$105k - $145k',
      skills: ['AWS', 'Kubernetes', 'Docker']
    },
  ];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Interview':
        return 'bg-[#FFC300] text-[#000000]';
      case 'Under Review':
        return 'bg-[#023047] text-[#f6f6f6]';
      default:
        return 'bg-[#d3d3d3] text-[#000000]';
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f6f6f6]">
      <Sidebar currentScreen="dashboard" navigateTo={navigateTo} />
      
      <main className="flex-1 overflow-x-hidden">
        <TopBar navigateTo={navigateTo} />
        
        {/* Header Section */}
        <div className="mt-16 bg-gradient-to-br from-[#000000] via-[#023047] to-[#000000] text-white p-8 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFC300] rounded-full blur-3xl"></div>
          </div>
          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <h1 className="text-3xl lg:text-4xl">Welcome back, John!</h1>
                  <Sparkles className="w-6 h-6 text-[#FFC300]" />
                </div>
                <p className="text-[#d3d3d3] text-lg">Here's your personalized job search dashboard</p>
              </div>
              <button 
                onClick={() => navigateTo('matched-jobs')}
                className="px-6 py-3 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] rounded-xl font-medium hover:shadow-xl hover:shadow-[#FFC300]/30 transition-all flex items-center gap-2 group"
              >
                <Zap className="w-5 h-5" />
                View AI Matches
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div 
                  key={index} 
                  className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all cursor-pointer border border-[#d3d3d3]/20 group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 ${stat.iconBg} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <Icon className={`w-6 h-6 ${stat.iconBg === 'bg-[#000000]' ? 'text-[#FFC300]' : 'text-[#000000]'}`} />
                    </div>
                  </div>
                  <h3 className="text-3xl text-[#000000] mb-1">{stat.value}</h3>
                  <p className="text-[#6f6f6f] mb-2">{stat.label}</p>
                  <div className="flex items-center gap-1 text-xs text-[#023047] font-medium">
                    <TrendingUp className="w-3 h-3" />
                    {stat.change}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Recent Applications - Takes 2 columns */}
            <div className="xl:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-[#d3d3d3]/20">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <h2 className="text-[#000000] text-xl">Recent Applications</h2>
                  <span className="px-2 py-1 bg-[#FFC300]/10 text-[#023047] rounded-lg text-xs font-medium">
                    {recentApplications.length} Active
                  </span>
                </div>
                <button 
                  onClick={() => navigateTo('applied-jobs')}
                  className="text-[#023047] hover:text-[#FFC300] transition-colors text-sm font-medium flex items-center gap-1 group"
                >
                  View All
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
              
              <div className="space-y-4">
                {recentApplications.map((app, index) => (
                  <div 
                    key={index} 
                    className="p-4 bg-[#f6f6f6] rounded-xl hover:bg-[#d3d3d3]/20 transition-all cursor-pointer"
                    onClick={() => navigateTo('application-details')}
                  >
                    <div className="flex flex-col sm:flex-row items-start gap-4 mb-3">
                      <div className="w-14 h-14 bg-gradient-to-br from-[#023047] to-[#034563] rounded-xl flex items-center justify-center text-[#FFC300] font-bold text-lg flex-shrink-0 hover:scale-110 transition-transform">
                        {app.logo}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h3 className="text-[#000000] font-medium">{app.position}</h3>
                          <span className="px-2 py-0.5 bg-[#FFC300]/20 text-[#023047] rounded text-xs font-medium">
                            {app.match}% Match
                          </span>
                        </div>
                        <p className="text-[#6f6f6f] text-sm mb-2">{app.company}</p>
                        <div className="flex items-center gap-2 text-[#6f6f6f] text-xs mb-2">
                          <Clock className="w-3 h-3" />
                          <span>{app.date}</span>
                        </div>

                        {/* Interview Progress */}
                        {app.interviewRounds && (
                          <div className="mb-2">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs text-[#6f6f6f]">
                                Interview: Round {app.interviewRounds.current}/{app.interviewRounds.total}
                              </span>
                            </div>
                            <div className="flex gap-1">
                              {Array.from({ length: app.interviewRounds.total }, (_, i) => (
                                <div
                                  key={i}
                                  className={`h-1.5 flex-1 rounded-full transition-all ${
                                    i < app.interviewRounds.current
                                      ? 'bg-gradient-to-r from-[#FFC300] to-[#ffdd57]'
                                      : 'bg-[#d3d3d3]/30'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Online Interview Details */}
                        {app.onlineInterview && (
                          <div className="bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 rounded-lg p-2 border border-[#FFC300]/30 mt-2">
                            <div className="flex items-center gap-2 mb-1">
                              <Video className="w-3 h-3 text-[#023047]" />
                              <span className="text-xs font-medium text-[#023047]">Next Interview</span>
                            </div>
                            <div className="grid grid-cols-2 gap-1 text-xs text-[#6f6f6f]">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                <span>{new Date(app.onlineInterview.date).toLocaleDateString()}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                <span>{app.onlineInterview.time}</span>
                              </div>
                              <div className="flex items-center gap-1 col-span-2">
                                <CheckCircle2 className="w-3 h-3" />
                                <span>{app.onlineInterview.platform}</span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                      <span className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap self-start sm:self-auto ${getStatusStyle(app.status)}`}>
                        {app.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Matches Sidebar */}
            <div className="xl:col-span-1 space-y-6">
              {/* AI Matches Card */}
              <div className="bg-gradient-to-br from-[#023047] to-[#034563] rounded-2xl p-6 text-white shadow-xl">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-10 h-10 bg-[#FFC300] rounded-xl flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-[#000000]" />
                  </div>
                  <div>
                    <h3 className="font-semibold">AI Job Matches</h3>
                    <p className="text-[#d3d3d3] text-xs">Powered by ML</p>
                  </div>
                </div>
                
                <div className="space-y-3 mb-4">
                  {aiMatches.map((job, index) => (
                    <div key={index} className="p-4 bg-white/10 rounded-xl backdrop-blur-sm hover:bg-white/20 transition-all cursor-pointer">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-white font-medium text-sm">{job.position}</h4>
                        <span className="px-2 py-1 bg-[#FFC300] text-[#000000] rounded-lg text-xs font-bold">
                          {job.match}%
                        </span>
                      </div>
                      <p className="text-[#d3d3d3] text-xs mb-2">{job.company}</p>
                      <div className="flex flex-wrap gap-1">
                        {job.skills.slice(0, 2).map((skill, i) => (
                          <span key={i} className="px-2 py-0.5 bg-white/10 text-white rounded text-xs">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => navigateTo('matched-jobs')}
                  className="w-full py-3 bg-[#FFC300] text-[#000000] rounded-xl font-medium hover:bg-[#ffdd57] transition-all flex items-center justify-center gap-2 group"
                >
                  View All Matches
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Profile Strength */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#d3d3d3]/20">
                <div className="flex items-center gap-2 mb-4">
                  <Award className="w-5 h-5 text-[#FFC300]" />
                  <h3 className="text-[#000000] font-semibold">Profile Strength</h3>
                </div>
                <div className="mb-3">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[#6f6f6f] text-sm">Overall Score</span>
                    <span className="text-[#000000] font-bold text-xl">92%</span>
                  </div>
                  <div className="h-2 bg-[#d3d3d3]/30 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-full" style={{ width: '92%' }}></div>
                  </div>
                </div>
                <button 
                  onClick={() => navigateTo('profile')}
                  className="w-full py-2 bg-[#f6f6f6] text-[#000000] rounded-xl text-sm font-medium hover:bg-[#d3d3d3]/30 transition-all"
                >
                  Improve Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}