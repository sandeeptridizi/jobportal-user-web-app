import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Screen } from '../App';
import { Building2, MapPin, Calendar, Eye, Sparkles, TrendingUp, Briefcase, Clock, Video, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

interface AppliedJobsProps {
  navigateTo: (screen: Screen) => void;
}

type TabType = 'jobs' | 'internships';

export function AppliedJobs({ navigateTo }: AppliedJobsProps) {
  const [activeTab, setActiveTab] = useState<TabType>('jobs');

  const appliedJobs = [
    {
      id: '1',
      company: 'TechCorp Inc.',
      position: 'Senior Frontend Developer',
      location: 'San Francisco, CA',
      appliedDate: '2024-11-28',
      status: 'Under Review',
      salary: '$120k - $160k',
      match: 95,
      interviewRounds: { current: 0, total: 3 }
    },
    {
      id: '2',
      company: 'DesignHub',
      position: 'UX/UI Designer',
      location: 'New York, NY',
      appliedDate: '2024-11-26',
      status: 'Interview Scheduled',
      salary: '$90k - $130k',
      match: 88,
      interviewRounds: { current: 1, total: 3 },
      onlineInterview: {
        date: '2024-12-18',
        time: '02:00 PM',
        platform: 'Google Meet',
        link: 'https://meet.google.com/abc-defg-hij'
      }
    },
    {
      id: '3',
      company: 'StartupXYZ',
      position: 'Full Stack Engineer',
      location: 'Austin, TX',
      appliedDate: '2024-11-25',
      status: 'Applied',
      salary: '$110k - $150k',
      match: 92,
      interviewRounds: { current: 0, total: 4 }
    },
    {
      id: '4',
      company: 'DataFlow Inc.',
      position: 'Backend Engineer',
      location: 'Seattle, WA',
      appliedDate: '2024-11-22',
      status: 'Rejected',
      salary: '$115k - $155k',
      match: 78,
      interviewRounds: { current: 1, total: 3 }
    },
    {
      id: '5',
      company: 'CloudTech Solutions',
      position: 'DevOps Engineer',
      location: 'Remote',
      appliedDate: '2024-11-20',
      status: 'Under Review',
      salary: '$105k - $145k',
      match: 85,
      interviewRounds: { current: 0, total: 2 }
    },
    {
      id: '6',
      company: 'Analytics Pro',
      position: 'Data Scientist',
      location: 'Boston, MA',
      appliedDate: '2024-11-18',
      status: 'Interview Scheduled',
      salary: '$115k - $165k',
      match: 90,
      interviewRounds: { current: 2, total: 4 },
      onlineInterview: {
        date: '2024-12-17',
        time: '10:30 AM',
        platform: 'Zoom',
        link: 'https://zoom.us/j/123456789'
      }
    }
  ];

  const appliedInternships = [
    {
      id: 'int1',
      company: 'TechCorp Inc.',
      position: 'Frontend Developer Intern',
      location: 'San Francisco, CA',
      appliedDate: '2024-11-27',
      status: 'Under Review',
      salary: '$25/hour',
      match: 93,
      duration: '3 months'
    },
    {
      id: 'int2',
      company: 'AppWorks',
      position: 'Mobile Development Intern',
      location: 'Austin, TX',
      appliedDate: '2024-11-25',
      status: 'Interview Scheduled',
      salary: '$27/hour',
      match: 91,
      duration: '3 months'
    },
    {
      id: 'int3',
      company: 'DataAnalytics Co.',
      position: 'Data Analyst Intern',
      location: 'New York, NY',
      appliedDate: '2024-11-23',
      status: 'Applied',
      salary: '$23/hour',
      match: 87,
      duration: '6 months'
    },
    {
      id: 'int4',
      company: 'DesignStudio',
      position: 'UX Design Intern',
      location: 'Remote',
      appliedDate: '2024-11-21',
      status: 'Under Review',
      salary: '$22/hour',
      match: 85,
      duration: '4 months'
    }
  ];

  const getCurrentItems = () => {
    return activeTab === 'jobs' ? appliedJobs : appliedInternships;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Interview Scheduled':
        return 'bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000]';
      case 'Under Review':
        return 'bg-gradient-to-r from-[#023047] to-[#034563] text-[#f6f6f6]';
      case 'Applied':
        return 'bg-[#d3d3d3] text-[#000000]';
      case 'Rejected':
        return 'bg-[#6f6f6f] text-[#f6f6f6]';
      default:
        return 'bg-[#d3d3d3] text-[#000000]';
    }
  };

  const getStatusCount = (status: string) => {
    const items = getCurrentItems();
    return items.filter(item => item.status === status).length;
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f6f6f6] to-[#ffffff]">
      <Sidebar currentScreen="applied-jobs" navigateTo={navigateTo} />
      
      <main className="flex-1 overflow-x-hidden">
        <TopBar navigateTo={navigateTo} />
        
        <div className="pt-20 px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <h1 className="text-[#000000] text-2xl sm:text-3xl lg:text-4xl">Applied Positions</h1>
            <Sparkles className="w-6 h-6 text-[#FFC300] animate-pulse" />
          </div>
          <p className="text-[#6f6f6f]">Track all your {activeTab === 'jobs' ? 'job' : 'internship'} applications with AI insights</p>
        </div>

        {/* Top Menu Tabs */}
        <div className="mb-6 bg-white rounded-2xl p-2 shadow-lg border border-[#d3d3d3]/30">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setActiveTab('jobs')}
              className={`px-6 py-3 rounded-xl transition-all font-medium text-sm sm:text-base flex items-center justify-center gap-2 ${
                activeTab === 'jobs'
                  ? 'bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] shadow-lg shadow-[#FFC300]/30'
                  : 'text-[#6f6f6f] hover:bg-[#f6f6f6] hover:text-[#023047]'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Jobs</span>
              <span className={`px-2 py-0.5 rounded-lg text-xs font-semibold ${
                activeTab === 'jobs'
                  ? 'bg-[#023047] text-[#FFC300]'
                  : 'bg-[#d3d3d3]/30 text-[#6f6f6f]'
              }`}>
                {appliedJobs.length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('internships')}
              className={`px-6 py-3 rounded-xl transition-all font-medium text-sm sm:text-base flex items-center justify-center gap-2 ${
                activeTab === 'internships'
                  ? 'bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] shadow-lg shadow-[#FFC300]/30'
                  : 'text-[#6f6f6f] hover:bg-[#f6f6f6] hover:text-[#023047]'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>Internships</span>
              <span className={`px-2 py-0.5 rounded-lg text-xs font-semibold ${
                activeTab === 'internships'
                  ? 'bg-[#023047] text-[#FFC300]'
                  : 'bg-[#d3d3d3]/30 text-[#6f6f6f]'
              }`}>
                {appliedInternships.length}
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-6 border border-[#d3d3d3]/30 shadow-lg transform hover:scale-105 transition-all">
            <div className="flex items-center justify-between mb-2">
              <p className="text-[#6f6f6f] text-sm">Total Applied</p>
              <div className="w-2 h-2 bg-[#FFC300] rounded-full animate-pulse"></div>
            </div>
            <h3 className="text-[#000000] text-3xl">{getCurrentItems().length}</h3>
          </div>
          <div className="bg-gradient-to-br from-[#023047] to-[#034563] rounded-2xl p-6 shadow-lg transform hover:scale-105 transition-all">
            <p className="text-[#f6f6f6]/80 text-sm mb-2">Under Review</p>
            <h3 className="text-[#f6f6f6] text-3xl">{getStatusCount('Under Review')}</h3>
          </div>
          <div className="bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-2xl p-6 shadow-lg transform hover:scale-105 transition-all">
            <p className="text-[#023047]/80 text-sm mb-2">Interviews</p>
            <h3 className="text-[#023047] text-3xl">{getStatusCount('Interview Scheduled')}</h3>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-[#d3d3d3]/30 shadow-lg transform hover:scale-105 transition-all">
            <p className="text-[#6f6f6f] text-sm mb-2">Rejected</p>
            <h3 className="text-[#000000] text-3xl">{getStatusCount('Rejected')}</h3>
          </div>
        </div>

        <div className="space-y-4">
          {getCurrentItems().map((item) => (
            <div 
              key={item.id} 
              className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30 hover:border-[#FFC300] transition-all"
            >
              <div className="flex flex-col lg:flex-row items-start gap-4">
                <div className="flex items-start gap-4 flex-1 w-full">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#023047] to-[#034563] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Building2 className="w-7 h-7 text-[#FFC300]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h3 className="text-[#000000]">{item.position}</h3>
                      <div className="flex items-center gap-1 bg-gradient-to-r from-[#FFC300]/20 to-[#ffdd57]/20 px-2 py-1 rounded-lg border border-[#FFC300]/30">
                        <TrendingUp className="w-3 h-3 text-[#023047]" />
                        <span className="text-[#023047] text-xs font-medium">{item.match}%</span>
                      </div>
                    </div>
                    <p className="text-[#6f6f6f] mb-3">{item.company}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-[#6f6f6f] mb-3">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{item.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>Applied: {new Date(item.appliedDate).toLocaleDateString()}</span>
                      </div>
                      <span className="text-[#023047] font-medium">{item.salary}</span>
                      {activeTab === 'internships' && 'duration' in item && (
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{item.duration}</span>
                        </div>
                      )}
                    </div>

                    {/* Interview Progress */}
                    {activeTab === 'jobs' && 'interviewRounds' in item && (
                      <div className="mb-3">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs text-[#6f6f6f]">
                            Interview Progress: Round {item.interviewRounds.current} of {item.interviewRounds.total}
                          </span>
                        </div>
                        <div className="flex gap-1">
                          {Array.from({ length: item.interviewRounds.total }, (_, i) => (
                            <div
                              key={i}
                              className={`h-2 flex-1 rounded-full transition-all ${
                                i < item.interviewRounds.current
                                  ? 'bg-gradient-to-r from-[#FFC300] to-[#ffdd57]'
                                  : 'bg-[#d3d3d3]/30'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Online Interview Details */}
                    {activeTab === 'jobs' && 'onlineInterview' in item && item.onlineInterview && (
                      <div className="bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 rounded-xl p-3 border border-[#FFC300]/30">
                        <div className="flex items-center gap-2 mb-2">
                          <Video className="w-4 h-4 text-[#023047]" />
                          <span className="text-sm font-medium text-[#023047]">Online Interview Scheduled</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#6f6f6f]">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            <span>{new Date(item.onlineInterview.date).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>{item.onlineInterview.time}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>{item.onlineInterview.platform}</span>
                          </div>
                          <a
                            href={item.onlineInterview.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#023047] hover:text-[#FFC300] transition-colors underline"
                          >
                            Join Meeting
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto">
                  <span className={`px-4 py-2 rounded-xl text-sm whitespace-nowrap text-center shadow-lg ${getStatusColor(item.status)}`}>
                    {item.status}
                  </span>
                  <button 
                    onClick={() => navigateTo('application-details')}
                    className="flex items-center justify-center gap-2 px-4 py-2 text-[#023047] border-2 border-[#023047] rounded-xl hover:bg-[#023047] hover:text-[#f6f6f6] transition-all transform hover:scale-105 font-medium"
                  >
                    <Eye className="w-4 h-4" />
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
          </div>
        </div>
      </main>
    </div>
  );
}