import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Screen } from '../App';
import { Search, SlidersHorizontal, MapPin, Briefcase, DollarSign, Clock, Bookmark, Star, Sparkles, TrendingUp, Zap, Building2 } from 'lucide-react';
import { useState } from 'react';

interface InternshipsProps {
  navigateTo: (screen: Screen) => void;
}

type TabType = 'all' | 'ai-matched' | 'recent';

export function Internships({ navigateTo }: InternshipsProps) {
  const [activeTab, setActiveTab] = useState<TabType>('ai-matched');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [savedInternships, setSavedInternships] = useState<string[]>([]);
  const [filters, setFilters] = useState({
    type: 'all',
    location: 'all',
    duration: 'all'
  });

  // All Internships Data
  const allInternships = [
    {
      id: 'int1',
      title: 'Frontend Developer Intern',
      company: 'TechCorp Inc.',
      location: 'San Francisco, CA',
      type: 'Internship',
      salary: '$25/hour',
      description: 'Join our team as a Frontend Developer Intern and gain hands-on experience with React.',
      tags: ['React', 'JavaScript', 'HTML/CSS'],
      match: 93,
      postedDate: '1 day ago',
      duration: '3 months'
    },
    {
      id: 'int2',
      title: 'UX Design Intern',
      company: 'DesignHub',
      location: 'New York, NY',
      type: 'Internship',
      salary: '$22/hour',
      description: 'Work with our design team to create user-centered digital experiences.',
      tags: ['Figma', 'UI Design', 'Wireframing'],
      match: 85,
      postedDate: '2 days ago',
      duration: '6 months'
    },
    {
      id: 'int3',
      title: 'Software Engineering Intern',
      company: 'StartupXYZ',
      location: 'Remote',
      type: 'Internship',
      salary: '$30/hour',
      description: 'Build features for our platform and learn from experienced engineers.',
      tags: ['Python', 'Node.js', 'Git'],
      match: 88,
      postedDate: '3 days ago',
      duration: '3 months'
    },
    {
      id: 'int4',
      title: 'Data Science Intern',
      company: 'Analytics Pro',
      location: 'Boston, MA',
      type: 'Internship',
      salary: '$28/hour',
      description: 'Work on real-world data projects and learn machine learning techniques.',
      tags: ['Python', 'SQL', 'Data Analysis'],
      match: 90,
      postedDate: '4 days ago',
      duration: '6 months'
    },
    {
      id: 'int5',
      title: 'Product Management Intern',
      company: 'InnovateCo',
      location: 'San Francisco, CA',
      type: 'Internship',
      salary: '$26/hour',
      description: 'Learn product strategy and work with cross-functional teams.',
      tags: ['Product Strategy', 'Agile', 'Analytics'],
      match: 82,
      postedDate: '5 days ago',
      duration: '4 months'
    },
    {
      id: 'int6',
      title: 'Mobile Development Intern',
      company: 'AppWorks',
      location: 'Austin, TX',
      type: 'Internship',
      salary: '$27/hour',
      description: 'Build mobile applications for iOS and Android platforms.',
      tags: ['React Native', 'Swift', 'Kotlin'],
      match: 91,
      postedDate: '1 day ago',
      duration: '3 months'
    },
    {
      id: 'int7',
      title: 'Marketing Intern',
      company: 'BrandBoost',
      location: 'Remote',
      type: 'Internship',
      salary: '$20/hour',
      description: 'Help execute marketing campaigns and analyze performance metrics.',
      tags: ['Marketing', 'Analytics', 'Content'],
      match: 78,
      postedDate: '6 days ago',
      duration: '3 months'
    },
    {
      id: 'int8',
      title: 'DevOps Intern',
      company: 'CloudTech',
      location: 'Seattle, WA',
      type: 'Internship',
      salary: '$29/hour',
      description: 'Learn cloud infrastructure and deployment automation.',
      tags: ['AWS', 'Docker', 'CI/CD'],
      match: 86,
      postedDate: '2 hours ago',
      duration: '4 months'
    }
  ];

  // AI Matched Internships (high match percentage)
  const aiMatchedInternships = allInternships.filter(internship => internship.match >= 88);

  // Recent Internships (posted within last 24 hours)
  const recentInternships = allInternships.filter(internship => 
    internship.postedDate.includes('hours ago') || internship.postedDate === '1 day ago'
  );

  const toggleSave = (internshipId: string) => {
    setSavedInternships(prev => 
      prev.includes(internshipId) 
        ? prev.filter(id => id !== internshipId)
        : [...prev, internshipId]
    );
  };

  const getCurrentInternships = () => {
    switch (activeTab) {
      case 'ai-matched':
        return aiMatchedInternships;
      case 'recent':
        return recentInternships;
      default:
        return allInternships;
    }
  };

  const tabs = [
    { id: 'ai-matched' as TabType, label: 'AI Matched', icon: Sparkles, count: aiMatchedInternships.length, highlight: true },
    { id: 'recent' as TabType, label: 'Recent Internships', icon: Clock, count: recentInternships.length },
    { id: 'all' as TabType, label: 'All Internships', icon: Briefcase, count: allInternships.length },
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f6f6f6] to-[#ffffff]">
      <Sidebar currentScreen="internships" navigateTo={navigateTo} />
      
      <main className="flex-1 overflow-x-hidden">
        <TopBar navigateTo={navigateTo} />
        
        <div className="pt-20 px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <h1 className="text-[#000000] text-2xl sm:text-3xl lg:text-4xl">Internship Portal</h1>
              <Sparkles className="w-6 h-6 text-[#FFC300] animate-pulse" />
            </div>
            <p className="text-[#6f6f6f]">Discover internship opportunities matched to your profile</p>
          </div>

          {/* Tabs */}
          <div className="mb-6 bg-white rounded-2xl p-2 shadow-lg border border-[#d3d3d3]/30">
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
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
          <div className="mb-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative group">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#6f6f6f] group-focus-within:text-[#FFC300] transition-colors" />
                <input
                  type="text"
                  placeholder="Search internships, companies, or keywords..."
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
                    <label className="block text-[#000000] mb-2 font-medium">Duration</label>
                    <select
                      value={filters.duration}
                      onChange={(e) => setFilters({ ...filters, duration: e.target.value })}
                      className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                    >
                      <option value="all">All Durations</option>
                      <option value="3-months">3 Months</option>
                      <option value="4-months">4 Months</option>
                      <option value="6-months">6 Months</option>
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
                    <label className="block text-[#000000] mb-2 font-medium">Type</label>
                    <select
                      value={filters.type}
                      onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                      className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                    >
                      <option value="all">All Types</option>
                      <option value="paid">Paid</option>
                      <option value="unpaid">Unpaid</option>
                      <option value="remote">Remote</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mb-4 flex items-center justify-between">
            <p className="text-[#6f6f6f]">{getCurrentInternships().length} internships found</p>
            {activeTab === 'ai-matched' && (
              <div className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 rounded-lg border border-[#FFC300]/20 animate-pulse">
                <Sparkles className="w-4 h-4 text-[#FFC300]" />
                <span className="text-[#023047] text-sm font-medium">AI Powered</span>
              </div>
            )}
          </div>

          {/* Internship Cards */}
          <div className="space-y-4">
            {getCurrentInternships().map((internship) => (
              <div 
                key={internship.id} 
                className={`bg-white rounded-2xl p-6 shadow-xl border transition-all transform hover:scale-[1.01] ${
                  activeTab === 'ai-matched'
                    ? 'border-[#FFC300] bg-gradient-to-br from-white to-[#FFC300]/5'
                    : 'border-[#d3d3d3]/30 hover:border-[#FFC300]'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h3 className="text-[#000000]">{internship.title}</h3>
                      <div className={`flex items-center gap-1 px-3 py-1 rounded-lg shadow-sm ${
                        activeTab === 'ai-matched'
                          ? 'bg-gradient-to-r from-[#FFC300] to-[#ffdd57] animate-pulse'
                          : 'bg-gradient-to-r from-[#FFC300]/80 to-[#ffdd57]/80'
                      }`}>
                        <TrendingUp className="w-3 h-3 text-[#023047]" />
                        <span className="text-[#023047] text-sm font-medium">{internship.match}% Match</span>
                      </div>
                    </div>
                    <p className="text-[#6f6f6f] mb-3">{internship.company}</p>
                    <p className="text-[#6f6f6f] mb-4">{internship.description}</p>

                    <div className="flex flex-wrap gap-4 mb-4">
                      <div className="flex items-center gap-2 text-[#6f6f6f] text-sm">
                        <MapPin className="w-4 h-4" />
                        <span>{internship.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[#6f6f6f] text-sm">
                        <Clock className="w-4 h-4" />
                        <span>{internship.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[#6f6f6f] text-sm">
                        <DollarSign className="w-4 h-4" />
                        <span>{internship.salary}</span>
                      </div>
                      {activeTab === 'recent' && (
                        <div className="flex items-center gap-2 text-[#6f6f6f] text-sm">
                          <Briefcase className="w-4 h-4" />
                          <span>{internship.postedDate}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {internship.tags.map((tag, index) => (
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
                      onClick={() => toggleSave(internship.id)}
                      className={`p-2 rounded-lg transition-all ${
                        savedInternships.includes(internship.id)
                          ? 'bg-[#FFC300] text-[#023047]'
                          : 'bg-[#f6f6f6] text-[#6f6f6f] hover:bg-[#d3d3d3]'
                      }`}
                    >
                      <Bookmark className={`w-5 h-5 ${savedInternships.includes(internship.id) ? 'fill-current' : ''}`} />
                    </button>
                    <button 
                      onClick={() => navigateTo('internship-view')}
                      className="px-6 py-3 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] rounded-xl hover:shadow-lg hover:shadow-[#FFC300]/30 transition-all transform hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap font-medium"
                    >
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