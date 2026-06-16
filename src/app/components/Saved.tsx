import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Screen } from '../App';
import { 
  Bookmark, 
  Briefcase, 
  MapPin, 
  Clock, 
  DollarSign, 
  Calendar,
  Building2,
  Trash2,
  Eye,
  TrendingUp,
  GraduationCap,
  Sparkles,
  Filter,
  Search
} from 'lucide-react';

interface SavedProps {
  navigateTo: (screen: Screen) => void;
}

interface SavedJob {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  posted: string;
  logo: string;
  aiMatch: number;
  savedDate: string;
}

interface SavedInternship {
  id: string;
  title: string;
  company: string;
  location: string;
  duration: string;
  stipend: string;
  posted: string;
  logo: string;
  aiMatch: number;
  savedDate: string;
}

export function Saved({ navigateTo }: SavedProps) {
  const [activeTab, setActiveTab] = useState<'jobs' | 'internships'>('jobs');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock saved jobs data
  const savedJobs: SavedJob[] = [
    {
      id: '1',
      title: 'Senior Frontend Developer',
      company: 'Google',
      location: 'Bangalore, India',
      type: 'Full-time',
      salary: '₹25-35 LPA',
      posted: '2 days ago',
      logo: 'https://logo.clearbit.com/google.com',
      aiMatch: 95,
      savedDate: '3 days ago'
    },
    {
      id: '2',
      title: 'UI/UX Designer',
      company: 'Microsoft',
      location: 'Hyderabad, India',
      type: 'Full-time',
      salary: '₹18-25 LPA',
      posted: '1 week ago',
      logo: 'https://logo.clearbit.com/microsoft.com',
      aiMatch: 88,
      savedDate: '5 days ago'
    },
    {
      id: '3',
      title: 'Full Stack Developer',
      company: 'Amazon',
      location: 'Mumbai, India',
      type: 'Full-time',
      salary: '₹22-30 LPA',
      posted: '3 days ago',
      logo: 'https://logo.clearbit.com/amazon.com',
      aiMatch: 92,
      savedDate: '1 week ago'
    },
    {
      id: '4',
      title: 'Data Scientist',
      company: 'Meta',
      location: 'Gurgaon, India',
      type: 'Full-time',
      salary: '₹28-40 LPA',
      posted: '5 days ago',
      logo: 'https://logo.clearbit.com/meta.com',
      aiMatch: 90,
      savedDate: '2 weeks ago'
    },
  ];

  // Mock saved internships data
  const savedInternships: SavedInternship[] = [
    {
      id: '1',
      title: 'Software Development Intern',
      company: 'Flipkart',
      location: 'Bangalore, India',
      duration: '6 months',
      stipend: '₹50,000/month',
      posted: '1 day ago',
      logo: 'https://logo.clearbit.com/flipkart.com',
      aiMatch: 93,
      savedDate: '2 days ago'
    },
    {
      id: '2',
      title: 'UI/UX Design Intern',
      company: 'Swiggy',
      location: 'Bangalore, India',
      duration: '3 months',
      stipend: '₹30,000/month',
      posted: '4 days ago',
      logo: 'https://logo.clearbit.com/swiggy.com',
      aiMatch: 87,
      savedDate: '4 days ago'
    },
    {
      id: '3',
      title: 'Data Analytics Intern',
      company: 'Zomato',
      location: 'Gurgaon, India',
      duration: '4 months',
      stipend: '₹35,000/month',
      posted: '2 days ago',
      logo: 'https://logo.clearbit.com/zomato.com',
      aiMatch: 91,
      savedDate: '1 week ago'
    },
  ];

  const handleRemoveSaved = (id: string, type: 'job' | 'internship') => {
    // Handle remove from saved
    console.log(`Removing ${type} with id: ${id}`);
  };

  return (
    <div className="flex min-h-screen bg-[#f6f6f6]">
      <Sidebar currentScreen="saved" navigateTo={navigateTo} />
      
      <main className="flex-1 overflow-x-hidden">
        <TopBar navigateTo={navigateTo} />
        
        <div className="pt-20 px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center shadow-lg">
                <Bookmark className="w-6 h-6 text-[#023047]" />
              </div>
              <div>
                <h1 className="text-[#000000]">Saved Items</h1>
                <p className="text-[#6f6f6f] text-sm">
                  {activeTab === 'jobs' ? savedJobs.length : savedInternships.length} {activeTab === 'jobs' ? 'jobs' : 'internships'} saved for later
                </p>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-2xl shadow-sm border border-[#d3d3d3]/30 mb-6">
            <div className="flex border-b border-[#d3d3d3]/30">
              <button
                onClick={() => setActiveTab('jobs')}
                className={`flex-1 px-6 py-4 transition-all relative ${
                  activeTab === 'jobs'
                    ? 'text-[#023047]'
                    : 'text-[#6f6f6f] hover:text-[#000000] hover:bg-[#f6f6f6]/50'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <Briefcase className="w-5 h-5" />
                  <span className="font-medium">Saved Jobs</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    activeTab === 'jobs'
                      ? 'bg-[#FFC300] text-[#000000]'
                      : 'bg-[#d3d3d3]/30 text-[#6f6f6f]'
                  }`}>
                    {savedJobs.length}
                  </span>
                </div>
                {activeTab === 'jobs' && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-t-full"></div>
                )}
              </button>

              <button
                onClick={() => setActiveTab('internships')}
                className={`flex-1 px-6 py-4 transition-all relative ${
                  activeTab === 'internships'
                    ? 'text-[#023047]'
                    : 'text-[#6f6f6f] hover:text-[#000000] hover:bg-[#f6f6f6]/50'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <GraduationCap className="w-5 h-5" />
                  <span className="font-medium">Saved Internships</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    activeTab === 'internships'
                      ? 'bg-[#FFC300] text-[#000000]'
                      : 'bg-[#d3d3d3]/30 text-[#6f6f6f]'
                  }`}>
                    {savedInternships.length}
                  </span>
                </div>
                {activeTab === 'internships' && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-t-full"></div>
                )}
              </button>
            </div>

            {/* Search Bar */}
            <div className="p-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#6f6f6f]" />
                <input
                  type="text"
                  placeholder={`Search saved ${activeTab}...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-[#f6f6f6] border-2 border-transparent rounded-xl focus:outline-none focus:border-[#FFC300] focus:bg-white text-[#000000] transition-all"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          {activeTab === 'jobs' ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {savedJobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-white rounded-2xl p-6 border border-[#d3d3d3]/30 hover:border-[#FFC300]/50 hover:shadow-lg transition-all group"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex gap-4">
                      <div className="w-14 h-14 bg-[#f6f6f6] rounded-xl flex items-center justify-center border border-[#d3d3d3]/30 overflow-hidden flex-shrink-0">
                        <img src={job.logo} alt={job.company} className="w-8 h-8 object-contain" />
                      </div>
                      <div>
                        <h3 className="text-[#000000] font-medium mb-1 group-hover:text-[#023047] transition-colors">
                          {job.title}
                        </h3>
                        <p className="text-[#6f6f6f] text-sm flex items-center gap-1">
                          <Building2 className="w-4 h-4" />
                          {job.company}
                        </p>
                      </div>
                    </div>

                    {/* AI Match Badge */}
                    <div className="bg-gradient-to-r from-[#FFC300]/20 to-[#ffdd57]/20 px-3 py-1.5 rounded-full border border-[#FFC300]/30">
                      <div className="flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-[#FFC300]" />
                        <span className="text-[#000000] text-xs font-bold">{job.aiMatch}% Match</span>
                      </div>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-2 mb-4">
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
                    <div className="flex items-center gap-2 text-[#6f6f6f] text-sm">
                      <Clock className="w-4 h-4" />
                      <span>Posted {job.posted}</span>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-[#d3d3d3]/30">
                    <div className="flex items-center gap-1 text-[#6f6f6f] text-xs">
                      <Bookmark className="w-3 h-3 fill-[#FFC300] text-[#FFC300]" />
                      <span>Saved {job.savedDate}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleRemoveSaved(job.id, 'job')}
                        className="p-2 text-[#6f6f6f] hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                        title="Remove from saved"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => navigateTo('job-view')}
                        className="px-4 py-2 bg-gradient-to-r from-[#023047] to-[#034563] text-[#FFC300] rounded-lg hover:shadow-lg transition-all text-sm font-medium flex items-center gap-1"
                      >
                        <Eye className="w-4 h-4" />
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {savedInternships.map((internship) => (
                <div
                  key={internship.id}
                  className="bg-white rounded-2xl p-6 border border-[#d3d3d3]/30 hover:border-[#FFC300]/50 hover:shadow-lg transition-all group"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex gap-4">
                      <div className="w-14 h-14 bg-[#f6f6f6] rounded-xl flex items-center justify-center border border-[#d3d3d3]/30 overflow-hidden flex-shrink-0">
                        <img src={internship.logo} alt={internship.company} className="w-8 h-8 object-contain" />
                      </div>
                      <div>
                        <h3 className="text-[#000000] font-medium mb-1 group-hover:text-[#023047] transition-colors">
                          {internship.title}
                        </h3>
                        <p className="text-[#6f6f6f] text-sm flex items-center gap-1">
                          <Building2 className="w-4 h-4" />
                          {internship.company}
                        </p>
                      </div>
                    </div>

                    {/* AI Match Badge */}
                    <div className="bg-gradient-to-r from-[#FFC300]/20 to-[#ffdd57]/20 px-3 py-1.5 rounded-full border border-[#FFC300]/30">
                      <div className="flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-[#FFC300]" />
                        <span className="text-[#000000] text-xs font-bold">{internship.aiMatch}% Match</span>
                      </div>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-[#6f6f6f] text-sm">
                      <MapPin className="w-4 h-4" />
                      <span>{internship.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#6f6f6f] text-sm">
                      <Calendar className="w-4 h-4" />
                      <span>{internship.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#6f6f6f] text-sm">
                      <DollarSign className="w-4 h-4" />
                      <span>{internship.stipend}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#6f6f6f] text-sm">
                      <Clock className="w-4 h-4" />
                      <span>Posted {internship.posted}</span>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-[#d3d3d3]/30">
                    <div className="flex items-center gap-1 text-[#6f6f6f] text-xs">
                      <Bookmark className="w-3 h-3 fill-[#FFC300] text-[#FFC300]" />
                      <span>Saved {internship.savedDate}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleRemoveSaved(internship.id, 'internship')}
                        className="p-2 text-[#6f6f6f] hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                        title="Remove from saved"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => navigateTo('internship-view')}
                        className="px-4 py-2 bg-gradient-to-r from-[#023047] to-[#034563] text-[#FFC300] rounded-lg hover:shadow-lg transition-all text-sm font-medium flex items-center gap-1"
                      >
                        <Eye className="w-4 h-4" />
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Empty State */}
          {((activeTab === 'jobs' && savedJobs.length === 0) || 
            (activeTab === 'internships' && savedInternships.length === 0)) && (
            <div className="bg-white rounded-2xl p-12 border border-[#d3d3d3]/30 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-[#FFC300]/20 to-[#ffdd57]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Bookmark className="w-10 h-10 text-[#FFC300]" />
              </div>
              <h3 className="text-[#000000] font-medium mb-2">No Saved {activeTab === 'jobs' ? 'Jobs' : 'Internships'}</h3>
              <p className="text-[#6f6f6f] text-sm mb-6">
                Start saving {activeTab === 'jobs' ? 'jobs' : 'internships'} to keep track of opportunities you're interested in
              </p>
              <button
                onClick={() => navigateTo(activeTab === 'jobs' ? 'job-listings' : 'internships')}
                className="px-6 py-3 bg-gradient-to-r from-[#023047] to-[#034563] text-[#FFC300] rounded-xl hover:shadow-lg transition-all font-medium"
              >
                Explore {activeTab === 'jobs' ? 'Jobs' : 'Internships'}
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}