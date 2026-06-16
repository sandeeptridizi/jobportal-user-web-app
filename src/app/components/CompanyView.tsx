import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Screen } from '../App';
import { MapPin, Users, Building2, Globe, Sparkles, TrendingUp, Calendar, DollarSign, Briefcase, Clock, ArrowLeft } from 'lucide-react';
import { useState } from 'react';

interface CompanyViewProps {
  navigateTo: (screen: Screen) => void;
}

export function CompanyView({ navigateTo }: CompanyViewProps) {
  const [activeTab, setActiveTab] = useState<'jobs' | 'internships'>('jobs');

  // Mock company data
  const company = {
    name: 'TechCorp Inc.',
    logo: '🏢',
    description: 'Leading technology company specializing in innovative software solutions and cutting-edge AI products. We are dedicated to transforming businesses through technology.',
    industry: 'Technology',
    size: '1000-5000 employees',
    location: 'San Francisco, CA',
    founded: '2010',
    website: 'www.techcorp.com',
    culture: 'Innovation-driven, collaborative environment with focus on work-life balance',
    benefits: [
      'Competitive salary and equity',
      'Comprehensive health insurance',
      'Flexible work arrangements',
      '401k matching',
      'Learning & development budget',
      'Unlimited PTO'
    ]
  };

  const openJobs = [
    {
      id: '1',
      title: 'Senior Frontend Developer',
      type: 'Full-time',
      location: 'San Francisco, CA',
      salary: '$120k - $160k',
      postedDate: '2 days ago',
      applicants: 45,
      matchPercentage: 98,
      description: 'We are looking for an experienced Frontend Developer to join our engineering team.',
      requirements: ['5+ years React experience', 'TypeScript expertise', 'UI/UX knowledge']
    },
    {
      id: '2',
      title: 'Full Stack Engineer',
      type: 'Full-time',
      location: 'San Francisco, CA',
      salary: '$110k - $150k',
      postedDate: '5 days ago',
      applicants: 68,
      matchPercentage: 92,
      description: 'Join our team to build scalable full-stack applications.',
      requirements: ['Node.js proficiency', 'React experience', 'Database knowledge']
    },
    {
      id: '3',
      title: 'DevOps Engineer',
      type: 'Full-time',
      location: 'Remote',
      salary: '$115k - $155k',
      postedDate: '1 week ago',
      applicants: 32,
      matchPercentage: 88,
      description: 'Help us build and maintain our cloud infrastructure.',
      requirements: ['AWS experience', 'Docker/Kubernetes', 'CI/CD pipelines']
    }
  ];

  const openInternships = [
    {
      id: 'int1',
      title: 'Software Engineering Intern',
      type: 'Internship',
      location: 'San Francisco, CA',
      salary: '$30/hour',
      postedDate: '3 days ago',
      applicants: 120,
      matchPercentage: 93,
      duration: '3 months',
      description: 'Get hands-on experience building real-world applications.',
      requirements: ['CS student', 'React basics', 'Problem-solving skills']
    },
    {
      id: 'int2',
      title: 'Data Science Intern',
      type: 'Internship',
      location: 'San Francisco, CA',
      salary: '$32/hour',
      postedDate: '1 week ago',
      applicants: 89,
      matchPercentage: 90,
      duration: '6 months',
      description: 'Work with our data team on ML models and analytics.',
      requirements: ['Python knowledge', 'Statistics background', 'ML coursework']
    }
  ];

  const getMatchColor = (percentage: number) => {
    if (percentage >= 95) return 'from-[#FFC300] to-[#ffdd57]';
    if (percentage >= 85) return 'from-[#023047] to-[#034563]';
    return 'from-[#6f6f6f] to-[#000000]';
  };

  const currentPositions = activeTab === 'jobs' ? openJobs : openInternships;

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f6f6f6] to-[#ffffff]">
      <Sidebar currentScreen="applied-companies" navigateTo={navigateTo} />
      
      <main className="flex-1 overflow-x-hidden">
        <TopBar navigateTo={navigateTo} />
        
        <div className="pt-20 px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <button
            onClick={() => navigateTo('applied-companies')}
            className="mb-6 flex items-center gap-2 text-[#6f6f6f] hover:text-[#023047] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Companies</span>
          </button>

          {/* Company Header */}
          <div className="bg-white rounded-2xl p-8 shadow-xl border border-[#d3d3d3]/30 mb-6">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="w-24 h-24 bg-gradient-to-br from-[#023047] to-[#034563] rounded-2xl flex items-center justify-center text-4xl shadow-lg">
                {company.logo}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <h1 className="text-[#000000] text-2xl sm:text-3xl lg:text-4xl">{company.name}</h1>
                  <Sparkles className="w-6 h-6 text-[#FFC300] animate-pulse" />
                </div>
                <p className="text-[#6f6f6f] mb-4">{company.description}</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="flex items-center gap-2 text-[#6f6f6f]">
                    <Building2 className="w-4 h-4 text-[#023047]" />
                    <span className="text-sm">{company.industry}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#6f6f6f]">
                    <Users className="w-4 h-4 text-[#023047]" />
                    <span className="text-sm">{company.size}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#6f6f6f]">
                    <MapPin className="w-4 h-4 text-[#023047]" />
                    <span className="text-sm">{company.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#6f6f6f]">
                    <Calendar className="w-4 h-4 text-[#023047]" />
                    <span className="text-sm">Founded {company.founded}</span>
                  </div>
                </div>

                <div className="mt-4">
                  <a 
                    href={`https://${company.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#023047] hover:text-[#FFC300] transition-colors"
                  >
                    <Globe className="w-4 h-4" />
                    <span className="text-sm">{company.website}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Company Info Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Culture */}
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-[#FFC300]" />
                <h3 className="text-[#000000]">Company Culture</h3>
              </div>
              <p className="text-[#6f6f6f] text-sm">{company.culture}</p>
            </div>

            {/* Open Positions */}
            <div className="bg-gradient-to-br from-[#FFC300]/10 to-[#ffdd57]/10 rounded-2xl p-6 shadow-xl border border-[#FFC300]/30">
              <div className="flex items-center gap-2 mb-4">
                <Briefcase className="w-5 h-5 text-[#FFC300]" />
                <h3 className="text-[#000000]">Open Positions</h3>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl text-[#000000]">{openJobs.length + openInternships.length}</span>
                <span className="text-[#6f6f6f] text-sm">positions available</span>
              </div>
            </div>

            {/* Your Applications */}
            <div className="bg-gradient-to-br from-[#023047]/5 to-[#034563]/5 rounded-2xl p-6 shadow-xl border border-[#023047]/10">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-[#023047]" />
                <h3 className="text-[#000000]">Your Applications</h3>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl text-[#000000]">3</span>
                <span className="text-[#6f6f6f] text-sm">applications submitted</span>
              </div>
            </div>
          </div>

          {/* Benefits */}
          <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30 mb-6">
            <h3 className="text-[#000000] mb-4">Benefits & Perks</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {company.benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-2 p-3 bg-[#f6f6f6] rounded-xl">
                  <div className="w-2 h-2 bg-[#FFC300] rounded-full"></div>
                  <span className="text-[#6f6f6f] text-sm">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Open Positions Section */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-4">
              <h2 className="text-[#000000] text-xl sm:text-2xl">Open Positions</h2>
              <Sparkles className="w-5 h-5 text-[#FFC300] animate-pulse" />
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-2xl p-2 shadow-lg border border-[#d3d3d3]/30 mb-6">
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
                    {openJobs.length}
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
                    {openInternships.length}
                  </span>
                </button>
              </div>
            </div>

            {/* Positions List */}
            <div className="space-y-4">
              {currentPositions.map((position) => (
                <div 
                  key={position.id}
                  className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30 hover:shadow-2xl hover:border-[#FFC300]/50 transition-all group"
                >
                  <div className="flex flex-col lg:flex-row gap-6">
                    {/* Left Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div>
                          <h3 className="text-[#000000] text-lg sm:text-xl mb-2 group-hover:text-[#023047] transition-colors">
                            {position.title}
                          </h3>
                          <div className="flex flex-wrap items-center gap-3 text-sm text-[#6f6f6f]">
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              <span>{position.location}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Briefcase className="w-4 h-4" />
                              <span>{position.type}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <DollarSign className="w-4 h-4" />
                              <span>{position.salary}</span>
                            </div>
                            {activeTab === 'internships' && 'duration' in position && (
                              <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                <span>{position.duration}</span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* AI Match Badge */}
                        <div className="flex-shrink-0">
                          <div className={`relative w-16 h-16 rounded-xl bg-gradient-to-br ${getMatchColor(position.matchPercentage)} p-0.5 shadow-lg`}>
                            <div className="w-full h-full bg-white rounded-xl flex flex-col items-center justify-center">
                              <span className="text-xl text-[#000000]">{position.matchPercentage}%</span>
                              <span className="text-[10px] text-[#6f6f6f]">Match</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <p className="text-[#6f6f6f] text-sm mb-4">{position.description}</p>

                      {/* Requirements */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {position.requirements.map((req, idx) => (
                          <span 
                            key={idx}
                            className="px-3 py-1 bg-[#f6f6f6] text-[#6f6f6f] text-xs rounded-lg border border-[#d3d3d3]/30"
                          >
                            {req}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-sm text-[#6f6f6f]">
                        <span>Posted {position.postedDate}</span>
                        <span>{position.applicants} applicants</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex lg:flex-col gap-3 justify-end items-end lg:items-stretch">
                      <button
                        onClick={() => navigateTo(activeTab === 'jobs' ? 'job-view' : 'internship-view')}
                        className="px-6 py-3 bg-gradient-to-r from-[#023047] to-[#034563] text-white rounded-xl hover:shadow-lg hover:shadow-[#023047]/30 transition-all whitespace-nowrap"
                      >
                        View Details
                      </button>
                      <button
                        onClick={() => navigateTo(activeTab === 'jobs' ? 'job-application' : 'internship-application')}
                        className="px-6 py-3 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] rounded-xl hover:shadow-lg hover:shadow-[#FFC300]/30 transition-all font-medium whitespace-nowrap"
                      >
                        Apply Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
