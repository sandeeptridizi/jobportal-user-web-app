import { Sidebar } from './Sidebar';
import { Screen } from '../App';
import { ArrowLeft, MapPin, Briefcase, DollarSign, Building2, Clock, Users, Sparkles, TrendingUp, Bookmark, Share2, CheckCircle } from 'lucide-react';
import { useState } from 'react';

interface JobViewProps {
  navigateTo: (screen: Screen) => void;
}

export function JobView({ navigateTo }: JobViewProps) {
  const [isSaved, setIsSaved] = useState(false);

  // Sample job data - in a real app, this would come from props or API
  const job = {
    id: '1',
    title: 'Senior Frontend Developer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$120k - $160k',
    postedDate: '2 days ago',
    applicants: '45 applicants',
    match: 98,
    description: 'We are looking for an experienced Senior Frontend Developer to join our innovative team. You will be responsible for building and maintaining high-quality web applications using modern technologies.',
    responsibilities: [
      'Design and develop user-facing features using React and TypeScript',
      'Build reusable components and front-end libraries for future use',
      'Optimize applications for maximum speed and scalability',
      'Collaborate with backend developers and designers to improve usability',
      'Stay up-to-date with emerging trends and technologies in frontend development'
    ],
    requirements: [
      '5+ years of experience with React and modern JavaScript',
      'Strong proficiency in TypeScript',
      'Experience with state management libraries (Redux, MobX, etc.)',
      'Familiarity with RESTful APIs and GraphQL',
      'Excellent problem-solving skills and attention to detail',
      'Bachelor\'s degree in Computer Science or related field'
    ],
    benefits: [
      'Competitive salary and equity package',
      'Comprehensive health, dental, and vision insurance',
      'Flexible work hours and remote work options',
      '401(k) matching program',
      'Professional development budget',
      'Catered lunches and snacks',
      'Modern office in downtown San Francisco'
    ],
    skills: ['React', 'TypeScript', 'JavaScript', 'CSS', 'HTML', 'Git', 'REST API'],
    aiInsights: [
      'Your React experience matches 98% of requirements',
      'Your TypeScript skills are highly relevant',
      'Location preference aligns with job location',
      'Salary range matches your expectations'
    ]
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f6f6f6] to-[#ffffff]">
      <Sidebar currentScreen="job-listings" navigateTo={navigateTo} />
      
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        {/* Back Button */}
        <button 
          onClick={() => navigateTo('job-listings')}
          className="flex items-center gap-2 text-[#6f6f6f] hover:text-[#023047] mb-6 transition-all group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Jobs</span>
        </button>

        {/* Job Header */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl border-2 border-[#FFC300]/30 mb-6">
          <div className="flex flex-col lg:flex-row gap-6 items-start justify-between">
            <div className="flex gap-4 flex-1">
              <div className="w-16 h-16 bg-gradient-to-br from-[#023047] to-[#034563] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                <Building2 className="w-8 h-8 text-[#FFC300]" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h1 className="text-[#000000] text-2xl sm:text-3xl">{job.title}</h1>
                  <div className="flex items-center gap-2 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] px-4 py-2 rounded-xl shadow-lg animate-pulse">
                    <TrendingUp className="w-4 h-4 text-[#023047]" />
                    <span className="text-[#023047] font-medium">{job.match}% Match</span>
                  </div>
                </div>
                <p className="text-[#6f6f6f] text-lg mb-4">{job.company}</p>
                <div className="flex flex-wrap gap-4 text-sm text-[#6f6f6f]">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4" />
                    <span>{job.type}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    <span className="text-[#023047] font-medium">{job.salary}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{job.postedDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>{job.applicants}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 w-full lg:w-auto">
              <button 
                onClick={() => navigateTo('job-application')}
                className="px-8 py-3 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] rounded-xl hover:shadow-lg hover:shadow-[#FFC300]/30 transition-all transform hover:scale-105 active:scale-95 whitespace-nowrap font-medium flex items-center justify-center gap-2"
              >
                <Sparkles className="w-5 h-5" />
                Apply Now
              </button>
              <div className="flex gap-2">
                <button 
                  onClick={() => setIsSaved(!isSaved)}
                  className={`flex-1 px-4 py-2 rounded-xl transition-all font-medium flex items-center justify-center gap-2 ${
                    isSaved 
                      ? 'bg-[#FFC300] text-[#023047]' 
                      : 'bg-[#f6f6f6] text-[#6f6f6f] hover:bg-[#d3d3d3]'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                  {isSaved ? 'Saved' : 'Save'}
                </button>
                <button className="px-4 py-2 bg-[#f6f6f6] text-[#6f6f6f] rounded-xl hover:bg-[#d3d3d3] transition-all">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <div className="bg-gradient-to-br from-[#FFC300]/10 to-[#ffdd57]/10 rounded-2xl p-6 border-2 border-[#FFC300]/30 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-[#FFC300]" />
            <h2 className="text-[#000000] text-xl">AI Match Analysis</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {job.aiInsights.map((insight, index) => (
              <div key={index} className="flex items-start gap-3 bg-white/50 rounded-xl p-4">
                <CheckCircle className="w-5 h-5 text-[#FFC300] flex-shrink-0 mt-0.5" />
                <span className="text-[#023047] text-sm">{insight}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Job Description */}
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
              <h2 className="text-[#000000] text-xl mb-4">Job Description</h2>
              <p className="text-[#6f6f6f] leading-relaxed">{job.description}</p>
            </div>

            {/* Responsibilities */}
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
              <h2 className="text-[#000000] text-xl mb-4">Key Responsibilities</h2>
              <ul className="space-y-3">
                {job.responsibilities.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-[#6f6f6f]">
                    <div className="w-1.5 h-1.5 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-full mt-2 flex-shrink-0"></div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Requirements */}
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
              <h2 className="text-[#000000] text-xl mb-4">Requirements</h2>
              <ul className="space-y-3">
                {job.requirements.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-[#6f6f6f]">
                    <div className="w-1.5 h-1.5 bg-gradient-to-r from-[#023047] to-[#034563] rounded-full mt-2 flex-shrink-0"></div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefits */}
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
              <h2 className="text-[#000000] text-xl mb-4">Benefits & Perks</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {job.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-2 text-[#6f6f6f]">
                    <CheckCircle className="w-4 h-4 text-[#FFC300] flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Required Skills */}
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
              <h2 className="text-[#000000] text-xl mb-4">Required Skills</h2>
              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill, index) => (
                  <span 
                    key={index}
                    className="px-3 py-2 bg-gradient-to-r from-[#f6f6f6] to-white text-[#023047] rounded-lg text-sm border border-[#d3d3d3]/30 font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Company Info */}
            <div className="bg-gradient-to-br from-[#023047] to-[#034563] rounded-2xl p-6 shadow-xl text-white">
              <h2 className="text-xl mb-4">About {job.company}</h2>
              <p className="text-[#f6f6f6] text-sm leading-relaxed mb-4">
                TechCorp Inc. is a leading technology company specializing in innovative software solutions. We're committed to creating a diverse and inclusive workplace.
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#d3d3d3]">Company Size:</span>
                  <span className="text-[#FFC300] font-medium">500-1000 employees</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#d3d3d3]">Industry:</span>
                  <span className="text-[#FFC300] font-medium">Technology</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#d3d3d3]">Founded:</span>
                  <span className="text-[#FFC300] font-medium">2010</span>
                </div>
              </div>
            </div>

            {/* Apply CTA */}
            <div className="bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-2xl p-6 shadow-xl">
              <h3 className="text-[#023047] text-lg mb-2">Ready to Apply?</h3>
              <p className="text-[#023047]/80 text-sm mb-4">
                Join our team and work on exciting projects with talented professionals.
              </p>
              <button 
                onClick={() => navigateTo('job-application')}
                className="w-full px-6 py-3 bg-[#023047] text-[#FFC300] rounded-xl hover:bg-[#034563] transition-all transform hover:scale-105 font-medium"
              >
                Start Application
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
