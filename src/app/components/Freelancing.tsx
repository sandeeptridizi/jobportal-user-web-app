import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Screen } from '../App';
import { Search, SlidersHorizontal, DollarSign, Clock, MapPin, Sparkles, Star, TrendingUp, Briefcase, Code, Palette, PenTool, BarChart, Shield, Zap } from 'lucide-react';
import { useState } from 'react';

interface FreelancingProps {
  navigateTo: (screen: Screen) => void;
}

export function Freelancing({ navigateTo }: FreelancingProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    category: 'all',
    budget: 'all',
    duration: 'all',
    experience: 'all',
    projectType: 'all'
  });

  const freelanceProjects = [
    {
      id: '1',
      title: 'E-commerce Website Development',
      client: 'TechRetail Inc.',
      clientRating: 4.8,
      category: 'Web Development',
      budget: '$2,500 - $4,000',
      budgetType: 'Fixed',
      duration: '4-6 weeks',
      postedTime: '2 hours ago',
      proposals: 12,
      location: 'Remote',
      description: 'Looking for an experienced web developer to build a modern e-commerce website using React and Node.js. Must have experience with payment gateway integration and responsive design.',
      skills: ['React', 'Node.js', 'MongoDB', 'Payment Integration', 'Responsive Design'],
      experienceLevel: 'Intermediate',
      projectType: 'Fixed Price',
      aiMatch: 95,
      verified: true,
      urgent: false
    },
    {
      id: '2',
      title: 'Mobile App UI/UX Design',
      client: 'StartupHub',
      clientRating: 4.9,
      category: 'Design',
      budget: '$1,500 - $2,500',
      budgetType: 'Fixed',
      duration: '2-3 weeks',
      postedTime: '5 hours ago',
      proposals: 8,
      location: 'Remote',
      description: 'Need a talented UI/UX designer to create modern and intuitive designs for our fitness mobile app. Should include wireframes, prototypes, and final designs.',
      skills: ['Figma', 'UI Design', 'UX Research', 'Prototyping', 'Mobile Design'],
      experienceLevel: 'Expert',
      projectType: 'Fixed Price',
      aiMatch: 92,
      verified: true,
      urgent: true
    },
    {
      id: '3',
      title: 'AI Chatbot Development',
      client: 'AutomateNow',
      clientRating: 4.7,
      category: 'AI/ML',
      budget: '$3,000 - $5,000',
      budgetType: 'Fixed',
      duration: '6-8 weeks',
      postedTime: '1 day ago',
      proposals: 15,
      location: 'Remote',
      description: 'Develop an AI-powered chatbot for customer support using natural language processing. Must integrate with our existing systems and provide training documentation.',
      skills: ['Python', 'NLP', 'TensorFlow', 'API Integration', 'Machine Learning'],
      experienceLevel: 'Expert',
      projectType: 'Fixed Price',
      aiMatch: 88,
      verified: true,
      urgent: false
    },
    {
      id: '4',
      title: 'Content Writing - Tech Blog',
      client: 'TechInsights Media',
      clientRating: 4.6,
      category: 'Content Writing',
      budget: '$500 - $800',
      budgetType: 'Fixed',
      duration: '1-2 weeks',
      postedTime: '3 hours ago',
      proposals: 24,
      location: 'Remote',
      description: 'Looking for a technical content writer to create 10 high-quality blog posts about AI, blockchain, and cloud computing. Must have strong research skills.',
      skills: ['Technical Writing', 'SEO', 'Research', 'Content Strategy'],
      experienceLevel: 'Intermediate',
      projectType: 'Fixed Price',
      aiMatch: 85,
      verified: false,
      urgent: false
    },
    {
      id: '5',
      title: 'Data Analytics Dashboard',
      client: 'DataViz Pro',
      clientRating: 4.8,
      category: 'Data Science',
      budget: '$2,000 - $3,500',
      budgetType: 'Fixed',
      duration: '3-4 weeks',
      postedTime: '6 hours ago',
      proposals: 10,
      location: 'Remote',
      description: 'Create an interactive data analytics dashboard using Python and Tableau. Should include real-time data visualization and export functionality.',
      skills: ['Python', 'Tableau', 'SQL', 'Data Visualization', 'Analytics'],
      experienceLevel: 'Intermediate',
      projectType: 'Fixed Price',
      aiMatch: 90,
      verified: true,
      urgent: true
    },
    {
      id: '6',
      title: 'Logo & Brand Identity Design',
      client: 'BrandWorks',
      clientRating: 4.9,
      category: 'Design',
      budget: '$800 - $1,200',
      budgetType: 'Fixed',
      duration: '1-2 weeks',
      postedTime: '8 hours ago',
      proposals: 32,
      location: 'Remote',
      description: 'Design a professional logo and complete brand identity package including color palette, typography, and brand guidelines for a new fintech startup.',
      skills: ['Logo Design', 'Brand Identity', 'Illustrator', 'Photoshop'],
      experienceLevel: 'Intermediate',
      projectType: 'Fixed Price',
      aiMatch: 87,
      verified: true,
      urgent: false
    },
    {
      id: '7',
      title: 'WordPress Website Customization',
      client: 'SmallBiz Solutions',
      clientRating: 4.5,
      category: 'Web Development',
      budget: '$600 - $1,000',
      budgetType: 'Fixed',
      duration: '1-2 weeks',
      postedTime: '12 hours ago',
      proposals: 18,
      location: 'Remote',
      description: 'Customize existing WordPress site with new theme, plugins, and performance optimization. Must ensure mobile responsiveness and SEO optimization.',
      skills: ['WordPress', 'PHP', 'CSS', 'SEO', 'Performance Optimization'],
      experienceLevel: 'Beginner',
      projectType: 'Fixed Price',
      aiMatch: 82,
      verified: false,
      urgent: false
    },
    {
      id: '8',
      title: 'Cybersecurity Audit & Assessment',
      client: 'SecureCloud Inc.',
      clientRating: 4.9,
      category: 'Security',
      budget: '$3,500 - $5,500',
      budgetType: 'Fixed',
      duration: '4-6 weeks',
      postedTime: '1 day ago',
      proposals: 6,
      location: 'Remote',
      description: 'Conduct comprehensive security audit of our cloud infrastructure, identify vulnerabilities, and provide detailed remediation plan with implementation support.',
      skills: ['Cybersecurity', 'Penetration Testing', 'Cloud Security', 'Compliance'],
      experienceLevel: 'Expert',
      projectType: 'Fixed Price',
      aiMatch: 78,
      verified: true,
      urgent: true
    },
    {
      id: '9',
      title: 'Video Editing - Marketing Content',
      client: 'CreativeMedia Co.',
      clientRating: 4.7,
      category: 'Video Editing',
      budget: '$1,000 - $1,800',
      budgetType: 'Fixed',
      duration: '2-3 weeks',
      postedTime: '4 hours ago',
      proposals: 20,
      location: 'Remote',
      description: 'Edit 15 short-form marketing videos for social media platforms. Must include motion graphics, color grading, and sound design.',
      skills: ['Premiere Pro', 'After Effects', 'Motion Graphics', 'Color Grading'],
      experienceLevel: 'Intermediate',
      projectType: 'Fixed Price',
      aiMatch: 84,
      verified: true,
      urgent: false
    }
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Web Development':
        return Code;
      case 'Design':
        return Palette;
      case 'AI/ML':
        return Zap;
      case 'Content Writing':
        return PenTool;
      case 'Data Science':
        return BarChart;
      case 'Security':
        return Shield;
      default:
        return Briefcase;
    }
  };

  const getMatchColor = (match: number) => {
    if (match >= 90) return 'from-[#FFC300] to-[#ffdd57]';
    if (match >= 80) return 'from-[#023047] to-[#034563]';
    return 'from-[#6f6f6f] to-[#d3d3d3]';
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f6f6f6] to-[#ffffff]">
      <Sidebar currentScreen="freelancing" navigateTo={navigateTo} />
      
      <main className="flex-1 overflow-x-hidden">
        <TopBar navigateTo={navigateTo} />
        
        <div className="pt-20 px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-[#000000] text-2xl sm:text-3xl lg:text-4xl">Freelance Projects</h1>
            <div className="w-10 h-10 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center shadow-lg">
              <Sparkles className="w-6 h-6 text-[#023047] animate-pulse" />
            </div>
          </div>
          <p className="text-[#6f6f6f]">Find AI-matched freelance opportunities that suit your skills</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-xl border-2 border-[#d3d3d3]/30 shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#6f6f6f] text-sm mb-1">Total Projects</p>
                <p className="text-[#000000] text-2xl font-semibold">245</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-[#FFC300]/20 to-[#ffdd57]/20 rounded-xl flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-[#FFC300]" />
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border-2 border-[#d3d3d3]/30 shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#6f6f6f] text-sm mb-1">AI Matches</p>
                <p className="text-[#000000] text-2xl font-semibold">48</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-[#023047]/20 to-[#034563]/20 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-[#023047]" />
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border-2 border-[#d3d3d3]/30 shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#6f6f6f] text-sm mb-1">Avg. Budget</p>
                <p className="text-[#000000] text-2xl font-semibold">$2.5K</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-[#FFC300]/20 to-[#ffdd57]/20 rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-[#FFC300]" />
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border-2 border-[#d3d3d3]/30 shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#6f6f6f] text-sm mb-1">Active Bids</p>
                <p className="text-[#000000] text-2xl font-semibold">7</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-[#023047]/20 to-[#034563]/20 rounded-xl flex items-center justify-center">
                <Star className="w-6 h-6 text-[#023047]" />
              </div>
            </div>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative group">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#6f6f6f] group-focus-within:text-[#FFC300] transition-colors" />
              <input
                type="text"
                placeholder="Search freelance projects..."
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

          {/* Filters */}
          {showFilters && (
            <div className="mt-4 p-6 bg-white rounded-xl border-2 border-[#d3d3d3] shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                <div>
                  <label className="block text-[#000000] mb-2 font-medium">Category</label>
                  <select
                    value={filters.category}
                    onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                  >
                    <option value="all">All Categories</option>
                    <option value="web-dev">Web Development</option>
                    <option value="design">Design</option>
                    <option value="ai-ml">AI/ML</option>
                    <option value="content">Content Writing</option>
                    <option value="data">Data Science</option>
                    <option value="security">Security</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#000000] mb-2 font-medium">Budget</label>
                  <select
                    value={filters.budget}
                    onChange={(e) => setFilters({ ...filters, budget: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                  >
                    <option value="all">All Budgets</option>
                    <option value="under-1k">Under $1,000</option>
                    <option value="1k-3k">$1,000 - $3,000</option>
                    <option value="3k-5k">$3,000 - $5,000</option>
                    <option value="above-5k">Above $5,000</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#000000] mb-2 font-medium">Duration</label>
                  <select
                    value={filters.duration}
                    onChange={(e) => setFilters({ ...filters, duration: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                  >
                    <option value="all">Any Duration</option>
                    <option value="short">1-2 weeks</option>
                    <option value="medium">2-4 weeks</option>
                    <option value="long">1-2 months</option>
                    <option value="extended">2+ months</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#000000] mb-2 font-medium">Experience</label>
                  <select
                    value={filters.experience}
                    onChange={(e) => setFilters({ ...filters, experience: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                  >
                    <option value="all">All Levels</option>
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="expert">Expert</option>
                  </select>
                </div>

                <div className="flex items-end">
                  <button
                    onClick={() => setFilters({ category: 'all', budget: 'all', duration: 'all', experience: 'all', projectType: 'all' })}
                    className="w-full px-4 py-3 bg-[#d3d3d3]/30 text-[#6f6f6f] rounded-xl hover:bg-[#d3d3d3]/50 transition-all font-medium"
                  >
                    Clear Filters
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Projects List */}
        <div className="space-y-4">
          {freelanceProjects.map((project) => {
            const CategoryIcon = getCategoryIcon(project.category);
            
            return (
              <div 
                key={project.id}
                className="bg-white rounded-2xl shadow-lg border border-[#d3d3d3]/30 hover:border-[#FFC300]/50 transition-all overflow-hidden group"
              >
                <div className="p-6">
                  {/* Project Header */}
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                    <div className="flex-1">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-12 h-12 bg-gradient-to-r from-[#023047] to-[#034563] rounded-xl flex items-center justify-center flex-shrink-0">
                          <CategoryIcon className="w-6 h-6 text-[#FFC300]" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <h3 className="text-[#000000] text-xl group-hover:text-[#023047] transition-colors">
                              {project.title}
                            </h3>
                            <div className={`px-3 py-1 bg-gradient-to-r ${getMatchColor(project.aiMatch)} text-white rounded-lg text-xs font-medium shadow-md flex items-center gap-1 flex-shrink-0`}>
                              <Sparkles className="w-3 h-3" />
                              {project.aiMatch}% Match
                            </div>
                          </div>
                          
                          <div className="flex flex-wrap items-center gap-2 mb-3">
                            <div className="flex items-center gap-2">
                              <span className="text-[#023047] font-medium">{project.client}</span>
                              {project.verified && (
                                <span className="px-2 py-0.5 bg-gradient-to-r from-[#FFC300]/20 to-[#ffdd57]/20 text-[#FFC300] rounded text-xs font-medium border border-[#FFC300]/30">
                                  ✓ Verified
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 text-[#FFC300] fill-current" />
                              <span className="text-[#6f6f6f] text-sm">{project.clientRating}</span>
                            </div>
                            <span className="text-[#d3d3d3]">•</span>
                            <span className="text-[#6f6f6f] text-sm">{project.postedTime}</span>
                            {project.urgent && (
                              <>
                                <span className="text-[#d3d3d3]">•</span>
                                <span className="px-2 py-0.5 bg-red-100 text-red-600 rounded text-xs font-medium">
                                  Urgent
                                </span>
                              </>
                            )}
                          </div>

                          <p className="text-[#6f6f6f] mb-4 leading-relaxed">{project.description}</p>

                          {/* Skills */}
                          <div className="flex flex-wrap gap-2 mb-4">
                            {project.skills.map((skill, index) => (
                              <span 
                                key={index}
                                className="px-3 py-1 bg-[#f6f6f6] text-[#023047] rounded-lg text-sm border border-[#d3d3d3]/30"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>

                          {/* Project Details */}
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                            <div className="flex items-center gap-2">
                              <DollarSign className="w-4 h-4 text-[#FFC300]" />
                              <div>
                                <p className="text-[#6f6f6f] text-xs">Budget</p>
                                <p className="text-[#000000] font-medium text-sm">{project.budget}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4 text-[#FFC300]" />
                              <div>
                                <p className="text-[#6f6f6f] text-xs">Duration</p>
                                <p className="text-[#000000] font-medium text-sm">{project.duration}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4 text-[#FFC300]" />
                              <div>
                                <p className="text-[#6f6f6f] text-xs">Location</p>
                                <p className="text-[#000000] font-medium text-sm">{project.location}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <TrendingUp className="w-4 h-4 text-[#FFC300]" />
                              <div>
                                <p className="text-[#6f6f6f] text-xs">Proposals</p>
                                <p className="text-[#000000] font-medium text-sm">{project.proposals}</p>
                              </div>
                            </div>
                          </div>

                          {/* Tags */}
                          <div className="flex flex-wrap gap-2">
                            <span className="px-3 py-1 bg-gradient-to-r from-[#023047]/10 to-[#034563]/10 text-[#023047] rounded-lg text-xs font-medium border border-[#023047]/20">
                              {project.category}
                            </span>
                            <span className="px-3 py-1 bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 text-[#FFC300] rounded-lg text-xs font-medium border border-[#FFC300]/20">
                              {project.experienceLevel}
                            </span>
                            <span className="px-3 py-1 bg-[#f6f6f6] text-[#6f6f6f] rounded-lg text-xs border border-[#d3d3d3]/30">
                              {project.projectType}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="flex justify-end pt-4 border-t border-[#d3d3d3]/30">
                    <button
                      onClick={() => navigateTo('freelancing-application')}
                      className="px-8 py-3 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] rounded-xl hover:shadow-lg hover:shadow-[#FFC300]/30 transition-all transform hover:scale-105 active:scale-95 font-medium flex items-center gap-2"
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
          </div>
        </div>
      </main>
    </div>
  );
}