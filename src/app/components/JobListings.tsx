import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Screen } from '../App';
import { Search, SlidersHorizontal, MapPin, Briefcase, DollarSign, Clock, Bookmark, Star, Sparkles, TrendingUp, Zap, Building2 } from 'lucide-react';
import { useState } from 'react';

interface JobListingsProps {
  navigateTo: (screen: Screen) => void;
}

type TabType = 'all' | 'ai-matched' | 'recent';

export function JobListings({ navigateTo }: JobListingsProps) {
  const [activeTab, setActiveTab] = useState<TabType>('ai-matched');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  const [filters, setFilters] = useState({
    type: 'all',
    location: 'all',
    salary: 'all'
  });

  // All Jobs Data
  const allJobs = [
    {
      id: '1',
      title: 'Senior Frontend Developer',
      company: 'TechCorp Inc.',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$120k - $160k',
      description: 'We are looking for a talented Senior Frontend Developer to join our growing team.',
      tags: ['React', 'TypeScript', 'JavaScript'],
      match: 95,
      postedDate: '2 hours ago'
    },
    {
      id: '2',
      title: 'UX/UI Designer',
      company: 'DesignHub',
      location: 'New York, NY',
      type: 'Full-time',
      salary: '$90k - $130k',
      description: 'Join our creative team as a UX/UI Designer and help shape digital experiences.',
      tags: ['Figma', 'UI Design', 'UX Research'],
      match: 88,
      postedDate: '5 hours ago'
    },
    {
      id: '3',
      title: 'Full Stack Engineer',
      company: 'StartupXYZ',
      location: 'Austin, TX',
      type: 'Full-time',
      salary: '$110k - $150k',
      description: 'Build innovative solutions from the ground up in a fast-paced startup environment.',
      tags: ['Node.js', 'React', 'PostgreSQL'],
      match: 92,
      postedDate: '1 day ago'
    },
    {
      id: '4',
      title: 'Product Manager',
      company: 'InnovateCo',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$130k - $170k',
      description: 'Lead product strategy and execution working with engineering and design teams.',
      tags: ['Product Strategy', 'Agile'],
      match: 85,
      postedDate: '1 day ago'
    },
    {
      id: '5',
      title: 'DevOps Engineer',
      company: 'CloudTech',
      location: 'Remote',
      type: 'Remote',
      salary: '$105k - $145k',
      description: 'Help us scale our infrastructure and improve deployment processes.',
      tags: ['AWS', 'Kubernetes', 'Docker'],
      match: 90,
      postedDate: '2 days ago'
    },
    {
      id: '6',
      title: 'Data Scientist',
      company: 'Analytics Pro',
      location: 'Boston, MA',
      type: 'Full-time',
      salary: '$115k - $165k',
      description: 'Build predictive models and derive insights from large datasets.',
      tags: ['Python', 'Machine Learning', 'SQL'],
      match: 87,
      postedDate: '2 days ago'
    }
  ];

  // AI Matched Jobs (high match percentage)
  const aiMatchedJobs = allJobs.filter(job => job.match >= 90);

  // Recent Jobs (posted within last 24 hours)
  const recentJobs = allJobs.filter(job => 
    job.postedDate.includes('hours ago') || job.postedDate === '1 day ago'
  );

  const toggleSave = (jobId: string) => {
    setSavedJobs(prev => 
      prev.includes(jobId) 
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };

  const getCurrentJobs = () => {
    switch (activeTab) {
      case 'ai-matched':
        return aiMatchedJobs;
      case 'recent':
        return recentJobs;
      default:
        return allJobs;
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Interview':
        return 'bg-[#FFC300] text-[#023047]';
      case 'Under Review':
        return 'bg-[#023047] text-white';
      default:
        return 'bg-[#d3d3d3] text-[#023047]';
    }
  };

  const tabs = [
    { id: 'ai-matched' as TabType, label: 'AI Matched', icon: Sparkles, count: aiMatchedJobs.length, highlight: true },
    { id: 'recent' as TabType, label: 'Recent Jobs', icon: Clock, count: recentJobs.length },
    { id: 'all' as TabType, label: 'All Jobs', icon: Briefcase, count: allJobs.length },
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f6f6f6] to-[#ffffff]">
      <Sidebar currentScreen="job-listings" navigateTo={navigateTo} />
      
      <main className="flex-1 overflow-x-hidden">
        <TopBar navigateTo={navigateTo} />
        
        <div className="pt-20 px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <h1 className="text-[#000000] text-2xl sm:text-3xl lg:text-4xl">Job Portal</h1>
              <Sparkles className="w-6 h-6 text-[#FFC300] animate-pulse" />
            </div>
            <p className="text-[#6f6f6f]">Browse and apply for AI-matched positions</p>
          </div>

          {/* Tabs */}
          <div className="mb-6 bg-white rounded-2xl p-2 shadow-lg border border-[#d3d3d3]/30">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative px-4 py-3 rounded-xl transition-all font-medium text-sm sm:text-base flex items-center justify-center gap-2 ${
                      activeTab === tab.id
                        ? tab.highlight
                          ? 'bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] shadow-lg shadow-[#FFC300]/30'
                          : 'bg-gradient-to-r from-[#023047] to-[#034563] text-white shadow-lg'
                        : 'text-[#6f6f6f] hover:bg-[#f6f6f6] hover:text-[#023047]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{tab.label}</span>
                    <span className="sm:hidden">{tab.label.split(' ')[0]}</span>
                    {tab.highlight && activeTab === tab.id && (
                      <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#023047] rounded-full animate-pulse"></span>
                    )}
                    <span className={`px-2 py-0.5 rounded-lg text-xs font-semibold ${
                      activeTab === tab.id
                        ? tab.highlight
                          ? 'bg-[#023047] text-[#FFC300]'
                          : 'bg-white/20 text-white'
                        : 'bg-[#d3d3d3]/30 text-[#6f6f6f]'
                    }`}>
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search & Filters */}
          {activeTab !== 'applied' && (
            <div className="mb-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative group">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#6f6f6f] group-focus-within:text-[#FFC300] transition-colors" />
                  <input
                    type="text"
                    placeholder="Search jobs, companies, or keywords..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] shadow-sm transition-all"
                  />
                </div>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="px-6 py-3 bg-gradient-to-r from-[#023047] to-[#034563] text-[#f6f6f6] rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2 font-medium transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  <SlidersHorizontal className="w-5 h-5" />
                  <span className="hidden sm:inline">Filters</span>
                </button>
              </div>

              {showFilters && (
                <div className="mt-4 p-6 bg-white rounded-xl border-2 border-[#d3d3d3] shadow-lg">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="group">
                      <label className="block text-[#000000] mb-2 font-medium">Job Type</label>
                      <select
                        value={filters.type}
                        onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                        className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                      >
                        <option value="all">All Types</option>
                        <option value="full-time">Full-time</option>
                        <option value="part-time">Part-time</option>
                        <option value="contract">Contract</option>
                        <option value="remote">Remote</option>
                      </select>
                    </div>
                    <div className="group">
                      <label className="block text-[#000000] mb-2 font-medium">Location</label>
                      <select
                        value={filters.location}
                        onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                        className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                      >
                        <option value="all">All Locations</option>
                        <option value="sf">San Francisco, CA</option>
                        <option value="ny">New York, NY</option>
                        <option value="austin">Austin, TX</option>
                        <option value="remote">Remote</option>
                      </select>
                    </div>
                    <div className="group">
                      <label className="block text-[#000000] mb-2 font-medium">Salary Range</label>
                      <select
                        value={filters.salary}
                        onChange={(e) => setFilters({ ...filters, salary: e.target.value })}
                        className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                      >
                        <option value="all">All Ranges</option>
                        <option value="0-100k">$0 - $100k</option>
                        <option value="100k-150k">$100k - $150k</option>
                        <option value="150k+">$150k+</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="mb-4 flex items-center justify-between">
            <p className="text-[#6f6f6f]">{getCurrentJobs().length} jobs found</p>
            {activeTab === 'ai-matched' && (
              <div className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 rounded-lg border border-[#FFC300]/20 animate-pulse">
                <Sparkles className="w-4 h-4 text-[#FFC300]" />
                <span className="text-[#023047] text-sm font-medium">AI Powered</span>
              </div>
            )}
          </div>

          {/* Job Cards */}
          <div className="space-y-4">
            {activeTab === 'applied' ? (
              // Applied Jobs View
              getCurrentJobs().map((job: any) => (
                <div 
                  key={job.id} 
                  className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30 hover:border-[#FFC300] transition-all"
                >
                  <div className="flex flex-col lg:flex-row items-start gap-4">
                    <div className="flex items-start gap-4 flex-1 w-full">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#023047] to-[#034563] rounded-xl flex items-center justify-center flex-shrink-0 text-[#FFC300] font-semibold">
                        {job.company.substring(0, 2)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-[#000000]">{job.title}</h3>
                          <span className="px-2 py-0.5 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#023047] rounded-lg text-xs font-medium">
                            {job.match}% Match
                          </span>
                        </div>
                        <p className="text-[#6f6f6f] mb-3">{job.company}</p>
                        <div className="flex flex-wrap gap-3 mb-3 text-sm text-[#6f6f6f]">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {job.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            Applied: {new Date(job.appliedDate).toLocaleDateString()}
                          </div>
                          <div className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4" />
                            {job.salary}
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {job.tags.map((tag: string, index: number) => (
                            <span 
                              key={index}
                              className="px-3 py-1 bg-gradient-to-r from-[#f6f6f6] to-white text-[#023047] rounded-lg text-sm border border-[#d3d3d3]/30"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <span className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap ${getStatusStyle(job.status)}`}>
                      {job.status}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              // Regular Jobs View (All, AI Matched, Recent)
              getCurrentJobs().map((job) => (
                <div 
                  key={job.id} 
                  className={`bg-white rounded-2xl p-6 shadow-xl border transition-all transform hover:scale-[1.01] ${
                    activeTab === 'ai-matched'
                      ? 'border-[#FFC300] bg-gradient-to-br from-white to-[#FFC300]/5'
                      : 'border-[#d3d3d3]/30 hover:border-[#FFC300]'
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <h3 className="text-[#000000]">{job.title}</h3>
                        <div className={`flex items-center gap-1 px-3 py-1 rounded-lg shadow-sm ${
                          activeTab === 'ai-matched'
                            ? 'bg-gradient-to-r from-[#FFC300] to-[#ffdd57] animate-pulse'
                            : 'bg-gradient-to-r from-[#FFC300]/80 to-[#ffdd57]/80'
                        }`}>
                          <TrendingUp className="w-3 h-3 text-[#023047]" />
                          <span className="text-[#023047] text-sm font-medium">{job.match}% Match</span>
                        </div>
                      </div>
                      <p className="text-[#6f6f6f] mb-3">{job.company}</p>
                      <p className="text-[#6f6f6f] mb-4">{job.description}</p>

                      <div className="flex flex-wrap gap-4 mb-4">
                        <div className="flex items-center gap-2 text-[#6f6f6f] text-sm">
                          <MapPin className="w-4 h-4" />
                          <span>{job.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[#6f6f6f] text-sm">
                          <Briefcase className="w-4 h-4" />
                          <span>{job.type}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[#6f6f6f] text-sm">
                          <DollarSign className="w-4 h-4" />
                          <span>{job.salary}</span>
                        </div>
                        {activeTab === 'recent' && (
                          <div className="flex items-center gap-2 text-[#6f6f6f] text-sm">
                            <Clock className="w-4 h-4" />
                            <span>{job.postedDate}</span>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {job.tags.map((tag, index) => (
                          <span 
                            key={index}
                            className="px-3 py-1 bg-gradient-to-r from-[#f6f6f6] to-white text-[#023047] rounded-lg text-sm border border-[#d3d3d3]/30"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 lg:items-end">
                      <button 
                        onClick={() => toggleSave(job.id)}
                        className={`p-2 rounded-lg transition-all ${
                          savedJobs.includes(job.id)
                            ? 'bg-[#FFC300] text-[#023047]'
                            : 'bg-[#f6f6f6] text-[#6f6f6f] hover:bg-[#d3d3d3]'
                        }`}
                      >
                        <Bookmark className={`w-5 h-5 ${savedJobs.includes(job.id) ? 'fill-current' : ''}`} />
                      </button>
                      <button 
                        onClick={() => navigateTo('job-view')}
                        className="px-6 py-3 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] rounded-xl hover:shadow-lg hover:shadow-[#FFC300]/30 transition-all transform hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap font-medium"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}