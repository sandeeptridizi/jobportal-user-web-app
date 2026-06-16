import { Sidebar } from './Sidebar';
import { Screen } from '../App';
import { MapPin, Briefcase, DollarSign, Clock, Bookmark, Sparkles, TrendingUp } from 'lucide-react';
import { useState } from 'react';

interface RecentJobsProps {
  navigateTo: (screen: Screen) => void;
}

export function RecentJobs({ navigateTo }: RecentJobsProps) {
  const [savedJobs, setSavedJobs] = useState<string[]>([]);

  const jobs = [
    {
      id: '1',
      title: 'Senior Frontend Developer',
      company: 'TechCorp Inc.',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$120k - $160k',
      postedDate: '2 hours ago',
      tags: ['React', 'TypeScript', 'JavaScript'],
      match: 95,
      aiInsight: 'Perfect skills match'
    },
    {
      id: '2',
      title: 'Product Designer',
      company: 'DesignStudio',
      location: 'New York, NY',
      type: 'Full-time',
      salary: '$95k - $135k',
      postedDate: '5 hours ago',
      tags: ['Figma', 'UI/UX', 'Prototyping'],
      match: 88,
      aiInsight: 'Great portfolio fit'
    },
    {
      id: '3',
      title: 'Full Stack Engineer',
      company: 'StartupXYZ',
      location: 'Austin, TX',
      type: 'Remote',
      salary: '$110k - $150k',
      postedDate: '1 day ago',
      tags: ['Node.js', 'React', 'PostgreSQL'],
      match: 92,
      aiInsight: 'Experience aligned'
    },
    {
      id: '4',
      title: 'DevOps Engineer',
      company: 'CloudTech Solutions',
      location: 'Remote',
      type: 'Full-time',
      salary: '$105k - $145k',
      postedDate: '1 day ago',
      tags: ['AWS', 'Kubernetes', 'Docker'],
      match: 85,
      aiInsight: 'Strong tech match'
    },
    {
      id: '5',
      title: 'Data Scientist',
      company: 'Analytics Pro',
      location: 'Boston, MA',
      type: 'Full-time',
      salary: '$115k - $165k',
      postedDate: '2 days ago',
      tags: ['Python', 'Machine Learning', 'SQL'],
      match: 90,
      aiInsight: 'AI skills aligned'
    },
    {
      id: '6',
      title: 'UX Researcher',
      company: 'UserFirst Labs',
      location: 'Seattle, WA',
      type: 'Contract',
      salary: '$90k - $120k',
      postedDate: '2 days ago',
      tags: ['User Research', 'Analytics', 'Figma'],
      match: 82,
      aiInsight: 'Good culture fit'
    }
  ];

  const toggleSave = (jobId: string) => {
    setSavedJobs(prev => 
      prev.includes(jobId) 
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f6f6f6] to-[#ffffff]">
      <Sidebar currentScreen="recent-jobs" navigateTo={navigateTo} />
      
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <h1 className="text-[#000000] text-2xl sm:text-3xl lg:text-4xl">Recent Jobs</h1>
            <Sparkles className="w-6 h-6 text-[#FFC300] animate-pulse" />
          </div>
          <p className="text-[#6f6f6f]">AI-curated latest job postings just for you</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {jobs.map((job) => (
            <div 
              key={job.id} 
              className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30 hover:border-[#FFC300] transition-all transform hover:scale-[1.02] relative overflow-hidden group"
            >
              {/* AI Match Badge */}
              <div className="absolute top-4 right-4 flex items-center gap-1 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] px-3 py-1 rounded-full shadow-lg z-10">
                <TrendingUp className="w-3 h-3 text-[#023047]" />
                <span className="text-[#023047] text-sm font-medium">{job.match}%</span>
              </div>

              <div className="flex items-start justify-between mb-4 pr-20">
                <div className="flex-1">
                  <h3 className="text-[#000000] mb-2">{job.title}</h3>
                  <p className="text-[#6f6f6f] mb-3">{job.company}</p>
                </div>
                <button
                  onClick={() => toggleSave(job.id)}
                  className={`p-2 rounded-xl transition-all transform hover:scale-110 ${
                    savedJobs.includes(job.id)
                      ? 'bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#023047] shadow-lg'
                      : 'bg-[#f6f6f6] text-[#6f6f6f] hover:bg-[#d3d3d3]'
                  }`}
                >
                  <Bookmark className={`w-5 h-5 ${savedJobs.includes(job.id) ? 'fill-current' : ''}`} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="flex items-center gap-2 text-[#6f6f6f] text-sm">
                  <MapPin className="w-4 h-4" />
                  <span className="truncate">{job.location}</span>
                </div>
                <div className="flex items-center gap-2 text-[#6f6f6f] text-sm">
                  <Briefcase className="w-4 h-4" />
                  <span className="truncate">{job.type}</span>
                </div>
                <div className="flex items-center gap-2 text-[#6f6f6f] text-sm">
                  <DollarSign className="w-4 h-4" />
                  <span className="truncate">{job.salary}</span>
                </div>
                <div className="flex items-center gap-2 text-[#6f6f6f] text-sm">
                  <Clock className="w-4 h-4" />
                  <span className="truncate">{job.postedDate}</span>
                </div>
              </div>

              {/* AI Insight */}
              <div className="mb-4 p-3 bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 rounded-xl border border-[#FFC300]/20">
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-[#FFC300]" />
                  <span className="text-[#023047] italic">{job.aiInsight}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {job.tags.map((tag, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1 bg-gradient-to-r from-[#f6f6f6] to-white text-[#023047] rounded-lg text-sm border border-[#d3d3d3]/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <button className="w-full py-3 bg-gradient-to-r from-[#023047] to-[#034563] text-[#f6f6f6] rounded-xl hover:shadow-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] font-medium">
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
