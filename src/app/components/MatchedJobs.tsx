import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Screen } from '../App';
import { TrendingUp, MapPin, Briefcase, DollarSign, Target, Sparkles, Zap, Clock, GraduationCap, Code, Award } from 'lucide-react';
import { useState } from 'react';

interface MatchedJobsProps {
  navigateTo: (screen: Screen) => void;
}

type TabType = 'jobs' | 'internships' | 'freelancing' | 'courses' | 'profile-score';

export function MatchedJobs({ navigateTo }: MatchedJobsProps) {
  const [activeTab, setActiveTab] = useState<TabType>('jobs');

  const matchedJobs = [
    {
      id: '1',
      title: 'Senior Frontend Developer',
      company: 'TechCorp Inc.',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$120k - $160k',
      matchPercentage: 98,
      matchReasons: ['5+ years React experience', 'TypeScript expertise', 'San Francisco location'],
      tags: ['React', 'TypeScript', 'JavaScript'],
      aiScore: 'Excellent'
    },
    {
      id: '2',
      title: 'Product Manager',
      company: 'InnovateCo',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$130k - $170k',
      matchPercentage: 95,
      matchReasons: ['Product strategy background', 'Tech industry experience', 'Agile methodology'],
      tags: ['Product Strategy', 'Agile', 'Leadership'],
      aiScore: 'Excellent'
    },
    {
      id: '3',
      title: 'Full Stack Engineer',
      company: 'StartupXYZ',
      location: 'Austin, TX',
      type: 'Remote',
      salary: '$110k - $150k',
      matchPercentage: 92,
      matchReasons: ['Full-stack experience', 'Node.js proficiency', 'Remote work preference'],
      tags: ['Node.js', 'React', 'PostgreSQL'],
      aiScore: 'Great'
    },
    {
      id: '4',
      title: 'DevOps Engineer',
      company: 'CloudTech Solutions',
      location: 'Remote',
      type: 'Remote',
      salary: '$105k - $145k',
      matchPercentage: 90,
      matchReasons: ['AWS certification', 'Kubernetes experience', 'Remote position'],
      tags: ['AWS', 'Kubernetes', 'Docker'],
      aiScore: 'Great'
    },
    {
      id: '5',
      title: 'UX/UI Designer',
      company: 'DesignHub',
      location: 'New York, NY',
      type: 'Full-time',
      salary: '$90k - $130k',
      matchPercentage: 88,
      matchReasons: ['Figma expertise', 'Portfolio quality', 'Design system experience'],
      tags: ['Figma', 'UI Design', 'UX Research'],
      aiScore: 'Good'
    },
    {
      id: '6',
      title: 'Data Scientist',
      company: 'Analytics Pro',
      location: 'Boston, MA',
      type: 'Full-time',
      salary: '$115k - $165k',
      matchPercentage: 85,
      matchReasons: ['Python proficiency', 'ML experience', 'Data analysis skills'],
      tags: ['Python', 'Machine Learning', 'SQL'],
      aiScore: 'Good'
    }
  ];

  const matchedInternships = [
    {
      id: 'int1',
      title: 'Frontend Developer Intern',
      company: 'TechCorp Inc.',
      location: 'San Francisco, CA',
      type: 'Internship',
      salary: '$25/hour',
      matchPercentage: 93,
      matchReasons: ['React fundamentals knowledge', 'JavaScript proficiency', 'Location preference'],
      tags: ['React', 'JavaScript', 'HTML/CSS'],
      aiScore: 'Excellent',
      duration: '3 months'
    },
    {
      id: 'int2',
      title: 'Mobile Development Intern',
      company: 'AppWorks',
      location: 'Austin, TX',
      type: 'Internship',
      salary: '$27/hour',
      matchPercentage: 91,
      matchReasons: ['React Native interest', 'Mobile development skills', 'Available immediately'],
      tags: ['React Native', 'Swift', 'Kotlin'],
      aiScore: 'Excellent',
      duration: '3 months'
    },
    {
      id: 'int3',
      title: 'Data Science Intern',
      company: 'Analytics Pro',
      location: 'Boston, MA',
      type: 'Internship',
      salary: '$28/hour',
      matchPercentage: 90,
      matchReasons: ['Python expertise', 'Data analysis background', 'ML coursework'],
      tags: ['Python', 'SQL', 'Data Analysis'],
      aiScore: 'Great',
      duration: '6 months'
    },
    {
      id: 'int4',
      title: 'Software Engineering Intern',
      company: 'StartupXYZ',
      location: 'Remote',
      type: 'Internship',
      salary: '$30/hour',
      matchPercentage: 88,
      matchReasons: ['Full-stack foundation', 'Git proficiency', 'Remote work setup'],
      tags: ['Python', 'Node.js', 'Git'],
      aiScore: 'Great',
      duration: '3 months'
    },
    {
      id: 'int5',
      title: 'DevOps Intern',
      company: 'CloudTech',
      location: 'Seattle, WA',
      type: 'Internship',
      salary: '$29/hour',
      matchPercentage: 86,
      matchReasons: ['Cloud computing knowledge', 'Docker experience', 'CI/CD interest'],
      tags: ['AWS', 'Docker', 'CI/CD'],
      aiScore: 'Great',
      duration: '4 months'
    }
  ];

  const getCurrentItems = () => {
    if (activeTab === 'jobs') return matchedJobs;
    if (activeTab === 'internships') return matchedInternships;
    return [];
  };

  const getMatchColor = (percentage: number) => {
    if (percentage >= 95) return 'from-[#FFC300] to-[#ffdd57]';
    if (percentage >= 85) return 'from-[#023047] to-[#034563]';
    return 'from-[#6f6f6f] to-[#000000]';
  };

  const getScoreColor = (score: string) => {
    if (score === 'Excellent') return 'text-[#FFC300]';
    if (score === 'Great') return 'text-[#023047]';
    return 'text-[#6f6f6f]';
  };

  const getTabTitle = () => {
    if (activeTab === 'jobs') return 'AI Matched Jobs';
    if (activeTab === 'internships') return 'AI Matched Internships';
    if (activeTab === 'freelancing') return 'AI Matched Freelance Projects';
    if (activeTab === 'courses') return 'AI Matched Courses';
    if (activeTab === 'profile-score') return 'AI Profile Score';
    return 'AI Matches';
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f6f6f6] to-[#ffffff]">
      <Sidebar currentScreen="matched-jobs" navigateTo={navigateTo} />
      
      <main className="flex-1 overflow-x-hidden">
        <TopBar navigateTo={navigateTo} />
        
        <div className="pt-20 px-4 sm:px-6 lg:px-8">
          {/* Top Navigation Tabs */}
          <div className="mb-6 bg-white rounded-2xl p-2 shadow-lg border border-[#d3d3d3]/30">
            <div className="grid grid-cols-5 gap-2">
              <button
                onClick={() => setActiveTab('jobs')}
                className={`px-4 py-3 rounded-xl transition-all font-medium text-sm flex items-center justify-center gap-2 ${
                  activeTab === 'jobs'
                    ? 'bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] shadow-lg shadow-[#FFC300]/30'
                    : 'text-[#6f6f6f] hover:bg-[#f6f6f6] hover:text-[#023047]'
                }`}
              >
                <Briefcase className="w-4 h-4" />
                <span className="hidden sm:inline">Jobs</span>
              </button>
              <button
                onClick={() => setActiveTab('internships')}
                className={`px-4 py-3 rounded-xl transition-all font-medium text-sm flex items-center justify-center gap-2 ${
                  activeTab === 'internships'
                    ? 'bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] shadow-lg shadow-[#FFC300]/30'
                    : 'text-[#6f6f6f] hover:bg-[#f6f6f6] hover:text-[#023047]'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span className="hidden sm:inline">Internships</span>
              </button>
              <button
                onClick={() => setActiveTab('freelancing')}
                className={`px-4 py-3 rounded-xl transition-all font-medium text-sm flex items-center justify-center gap-2 ${
                  activeTab === 'freelancing'
                    ? 'bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] shadow-lg shadow-[#FFC300]/30'
                    : 'text-[#6f6f6f] hover:bg-[#f6f6f6] hover:text-[#023047]'
                }`}
              >
                <Code className="w-4 h-4" />
                <span className="hidden sm:inline">Freelancing</span>
              </button>
              <button
                onClick={() => setActiveTab('courses')}
                className={`px-4 py-3 rounded-xl transition-all font-medium text-sm flex items-center justify-center gap-2 ${
                  activeTab === 'courses'
                    ? 'bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] shadow-lg shadow-[#FFC300]/30'
                    : 'text-[#6f6f6f] hover:bg-[#f6f6f6] hover:text-[#023047]'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span className="hidden sm:inline">Courses</span>
              </button>
              <button
                onClick={() => setActiveTab('profile-score')}
                className={`px-4 py-3 rounded-xl transition-all font-medium text-sm flex items-center justify-center gap-2 ${
                  activeTab === 'profile-score'
                    ? 'bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] shadow-lg shadow-[#FFC300]/30'
                    : 'text-[#6f6f6f] hover:bg-[#f6f6f6] hover:text-[#023047]'
                }`}
              >
                <Award className="w-4 h-4" />
                <span className="hidden sm:inline">Profile Score</span>
              </button>
            </div>
          </div>

          <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <h1 className="text-[#000000] text-2xl sm:text-3xl lg:text-4xl">{getTabTitle()}</h1>
            <div className="relative">
              <Sparkles className="w-6 h-6 text-[#FFC300] animate-pulse" />
              <Zap className="w-3 h-3 text-[#FFC300] absolute -top-1 -right-1 animate-ping" />
            </div>
          </div>
          <p className="text-[#6f6f6f]">
            {activeTab === 'jobs' || activeTab === 'internships' 
              ? `${activeTab === 'jobs' ? 'Jobs' : 'Internships'} that perfectly match your AI-analyzed profile`
              : activeTab === 'freelancing'
              ? 'Freelance projects matched to your skills'
              : activeTab === 'courses'
              ? 'Courses to enhance your profile'
              : 'Your comprehensive AI-generated profile analysis'}
          </p>
        </div>

        {/* Content based on active tab */}
        {(activeTab === 'jobs' || activeTab === 'internships') && (
          <div className="space-y-6">
            {getCurrentItems().map((job) => (
            <div 
              key={job.id} 
              className="bg-white rounded-2xl p-6 shadow-2xl border-2 border-[#FFC300]/50 hover:border-[#FFC300] transition-all relative overflow-hidden"
            >
              {/* Gradient Background Effect */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#FFC300]/10 to-transparent rounded-bl-full"></div>
              
              <div className="flex flex-col lg:flex-row items-start gap-4 relative z-10">
                <div className="flex-1 w-full">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <h3 className="text-[#000000]">{job.title}</h3>
                    <div className={`flex items-center gap-2 bg-gradient-to-r ${getMatchColor(job.matchPercentage)} px-4 py-2 rounded-xl shadow-lg`}>
                      <TrendingUp className="w-4 h-4 text-white" />
                      <span className="text-white font-medium">{job.matchPercentage}% Match</span>
                    </div>
                    <div className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-white to-[#f6f6f6] rounded-lg border border-[#d3d3d3]/30">
                      <Sparkles className={`w-3 h-3 ${getScoreColor(job.aiScore)}`} />
                      <span className={`text-sm font-medium ${getScoreColor(job.aiScore)}`}>{job.aiScore}</span>
                    </div>
                  </div>
                  
                  <p className="text-[#6f6f6f] mb-4">{job.company}</p>
                  
                  <div className="flex flex-wrap gap-4 mb-4 text-sm text-[#6f6f6f]">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Briefcase className="w-4 h-4" />
                      <span>{job.type}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4" />
                      <span className="font-medium text-[#023047]">{job.salary}</span>
                    </div>
                  </div>

                  <div className="mb-4 p-4 bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 rounded-xl border border-[#FFC300]/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Zap className="w-4 h-4 text-[#FFC300]" />
                      <p className="text-[#000000] text-sm font-medium">AI Match Analysis:</p>
                    </div>
                    <ul className="space-y-1">
                      {job.matchReasons.map((reason, index) => (
                        <li key={index} className="text-[#6f6f6f] text-sm flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-full mt-1.5 flex-shrink-0"></div>
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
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

                <button 
                  onClick={() => navigateTo(activeTab === 'jobs' ? 'job-view' : 'internship-view')}
                  className="w-full lg:w-auto px-8 py-3 bg-gradient-to-r from-[#023047] to-[#034563] text-[#f6f6f6] rounded-xl hover:shadow-xl hover:shadow-[#023047]/30 transition-all transform hover:scale-105 active:scale-95 whitespace-nowrap font-medium flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  View Details
                </button>
              </div>
            </div>
          ))}
          </div>
        )}

        {/* Freelancing Content */}
        {activeTab === 'freelancing' && (
          <div className="bg-white rounded-2xl p-8 shadow-xl border border-[#d3d3d3]/30">
            <div className="text-center">
              <Code className="w-16 h-16 mx-auto mb-4 text-[#FFC300]" />
              <h2 className="text-[#000000] mb-2">Freelance Projects Coming Soon</h2>
              <p className="text-[#6f6f6f]">AI-matched freelance opportunities will be displayed here</p>
            </div>
          </div>
        )}

        {/* Courses Content */}
        {activeTab === 'courses' && (
          <div className="bg-white rounded-2xl p-8 shadow-xl border border-[#d3d3d3]/30">
            <div className="text-center">
              <GraduationCap className="w-16 h-16 mx-auto mb-4 text-[#FFC300]" />
              <h2 className="text-[#000000] mb-2">Recommended Courses Coming Soon</h2>
              <p className="text-[#6f6f6f]">AI-recommended courses to boost your profile will be displayed here</p>
            </div>
          </div>
        )}

        {/* Profile Score Content */}
        {activeTab === 'profile-score' && (
          <div className="space-y-6">
            {/* Profile Score Overview */}
            <div className="bg-gradient-to-br from-[#FFC300]/10 to-[#ffdd57]/10 rounded-2xl p-8 shadow-xl border border-[#FFC300]/30">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-center md:text-left">
                  <h2 className="text-[#000000] mb-2">Your AI Profile Score</h2>
                  <p className="text-[#6f6f6f]">Based on comprehensive AI analysis of your profile</p>
                </div>
                <div className="relative w-40 h-40">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="80"
                      cy="80"
                      r="70"
                      stroke="#d3d3d3"
                      strokeWidth="12"
                      fill="none"
                    />
                    <circle
                      cx="80"
                      cy="80"
                      r="70"
                      stroke="url(#gradient)"
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray={`${(92 / 100) * 440} 440`}
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#FFC300" />
                        <stop offset="100%" stopColor="#ffdd57" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="text-4xl text-[#000000]">92</span>
                    <span className="text-[#6f6f6f] text-sm">out of 100</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Score Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[#000000]">Skills Match</h3>
                  <span className="text-[#FFC300]">95%</span>
                </div>
                <div className="h-2 bg-[#d3d3d3]/30 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#FFC300] to-[#ffdd57]" style={{ width: '95%' }}></div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[#000000]">Experience Level</h3>
                  <span className="text-[#023047]">88%</span>
                </div>
                <div className="h-2 bg-[#d3d3d3]/30 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#023047] to-[#034563]" style={{ width: '88%' }}></div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[#000000]">Profile Completeness</h3>
                  <span className="text-[#FFC300]">100%</span>
                </div>
                <div className="h-2 bg-[#d3d3d3]/30 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#FFC300] to-[#ffdd57]" style={{ width: '100%' }}></div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[#000000]">Market Demand</h3>
                  <span className="text-[#023047]">90%</span>
                </div>
                <div className="h-2 bg-[#d3d3d3]/30 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#023047] to-[#034563]" style={{ width: '90%' }}></div>
                </div>
              </div>
            </div>

            {/* AI Recommendations */}
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-[#FFC300]" />
                <h3 className="text-[#000000]">AI Recommendations to Improve</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-[#f6f6f6] rounded-xl">
                  <div className="w-2 h-2 bg-[#FFC300] rounded-full mt-2"></div>
                  <div>
                    <p className="text-[#000000] mb-1">Add more project details</p>
                    <p className="text-[#6f6f6f] text-sm">Include specific technologies and outcomes</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-[#f6f6f6] rounded-xl">
                  <div className="w-2 h-2 bg-[#023047] rounded-full mt-2"></div>
                  <div>
                    <p className="text-[#000000] mb-1">Complete skill endorsements</p>
                    <p className="text-[#6f6f6f] text-sm">Get endorsements for your top skills</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-[#f6f6f6] rounded-xl">
                  <div className="w-2 h-2 bg-[#FFC300] rounded-full mt-2"></div>
                  <div>
                    <p className="text-[#000000] mb-1">Upload portfolio samples</p>
                    <p className="text-[#6f6f6f] text-sm">Showcase your best work to stand out</p>
                  </div>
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