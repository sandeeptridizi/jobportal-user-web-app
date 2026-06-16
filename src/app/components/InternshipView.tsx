import { Sidebar } from './Sidebar';
import { Screen } from '../App';
import { ArrowLeft, MapPin, Clock, DollarSign, Building2, Calendar, Users, Sparkles, TrendingUp, Bookmark, Share2, CheckCircle } from 'lucide-react';
import { useState } from 'react';

interface InternshipViewProps {
  navigateTo: (screen: Screen) => void;
}

export function InternshipView({ navigateTo }: InternshipViewProps) {
  const [isSaved, setIsSaved] = useState(false);

  // Sample internship data
  const internship = {
    id: 'int1',
    title: 'Frontend Developer Intern',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    type: 'Internship',
    salary: '$25/hour',
    duration: '3 months',
    startDate: 'June 2024',
    postedDate: '1 day ago',
    applicants: '28 applicants',
    match: 93,
    description: 'Join our team as a Frontend Developer Intern and gain hands-on experience with React and modern web technologies. You\'ll work alongside experienced engineers on real-world projects.',
    responsibilities: [
      'Develop user-facing features using React and JavaScript',
      'Write clean, maintainable code with proper documentation',
      'Participate in code reviews and team meetings',
      'Collaborate with designers to implement UI/UX designs',
      'Learn best practices in software development'
    ],
    requirements: [
      'Currently pursuing a degree in Computer Science or related field',
      'Basic knowledge of React and JavaScript',
      'Understanding of HTML and CSS',
      'Strong problem-solving skills',
      'Excellent communication and teamwork abilities',
      'Eagerness to learn and grow'
    ],
    benefits: [
      'Competitive hourly compensation',
      'Mentorship from senior engineers',
      'Flexible working hours',
      'Potential for full-time offer',
      'Learning and development opportunities',
      'Company events and team activities'
    ],
    skills: ['React', 'JavaScript', 'HTML', 'CSS', 'Git'],
    aiInsights: [
      'Your React skills align perfectly with requirements',
      'JavaScript proficiency matches expectations',
      'Location preference matches internship location',
      'Available for the specified duration'
    ]
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f6f6f6] to-[#ffffff]">
      <Sidebar currentScreen="internships" navigateTo={navigateTo} />
      
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        {/* Back Button */}
        <button 
          onClick={() => navigateTo('internships')}
          className="flex items-center gap-2 text-[#6f6f6f] hover:text-[#023047] mb-6 transition-all group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Internships</span>
        </button>

        {/* Internship Header */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl border-2 border-[#FFC300]/30 mb-6">
          <div className="flex flex-col lg:flex-row gap-6 items-start justify-between">
            <div className="flex gap-4 flex-1">
              <div className="w-16 h-16 bg-gradient-to-br from-[#023047] to-[#034563] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                <Building2 className="w-8 h-8 text-[#FFC300]" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h1 className="text-[#000000] text-2xl sm:text-3xl">{internship.title}</h1>
                  <div className="flex items-center gap-2 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] px-4 py-2 rounded-xl shadow-lg animate-pulse">
                    <TrendingUp className="w-4 h-4 text-[#023047]" />
                    <span className="text-[#023047] font-medium">{internship.match}% Match</span>
                  </div>
                </div>
                <p className="text-[#6f6f6f] text-lg mb-4">{internship.company}</p>
                <div className="flex flex-wrap gap-4 text-sm text-[#6f6f6f]">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{internship.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{internship.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    <span className="text-[#023047] font-medium">{internship.salary}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>Start: {internship.startDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>{internship.applicants}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 w-full lg:w-auto">
              <button 
                onClick={() => navigateTo('internship-application')}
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
            {internship.aiInsights.map((insight, index) => (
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
            {/* Description */}
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
              <h2 className="text-[#000000] text-xl mb-4">About This Internship</h2>
              <p className="text-[#6f6f6f] leading-relaxed">{internship.description}</p>
            </div>

            {/* Responsibilities */}
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
              <h2 className="text-[#000000] text-xl mb-4">What You'll Do</h2>
              <ul className="space-y-3">
                {internship.responsibilities.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-[#6f6f6f]">
                    <div className="w-1.5 h-1.5 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-full mt-2 flex-shrink-0"></div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Requirements */}
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
              <h2 className="text-[#000000] text-xl mb-4">What We're Looking For</h2>
              <ul className="space-y-3">
                {internship.requirements.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-[#6f6f6f]">
                    <div className="w-1.5 h-1.5 bg-gradient-to-r from-[#023047] to-[#034563] rounded-full mt-2 flex-shrink-0"></div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefits */}
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
              <h2 className="text-[#000000] text-xl mb-4">What We Offer</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {internship.benefits.map((benefit, index) => (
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
                {internship.skills.map((skill, index) => (
                  <span 
                    key={index}
                    className="px-3 py-2 bg-gradient-to-r from-[#f6f6f6] to-white text-[#023047] rounded-lg text-sm border border-[#d3d3d3]/30 font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Internship Details */}
            <div className="bg-gradient-to-br from-[#023047] to-[#034563] rounded-2xl p-6 shadow-xl text-white">
              <h2 className="text-xl mb-4">Internship Details</h2>
              <div className="space-y-3">
                <div>
                  <span className="text-[#d3d3d3] text-sm">Duration</span>
                  <p className="text-[#FFC300] font-medium">{internship.duration}</p>
                </div>
                <div>
                  <span className="text-[#d3d3d3] text-sm">Compensation</span>
                  <p className="text-[#FFC300] font-medium">{internship.salary}</p>
                </div>
                <div>
                  <span className="text-[#d3d3d3] text-sm">Start Date</span>
                  <p className="text-[#FFC300] font-medium">{internship.startDate}</p>
                </div>
                <div>
                  <span className="text-[#d3d3d3] text-sm">Location</span>
                  <p className="text-[#FFC300] font-medium">{internship.location}</p>
                </div>
                <div>
                  <span className="text-[#d3d3d3] text-sm">Type</span>
                  <p className="text-[#FFC300] font-medium">Paid Internship</p>
                </div>
              </div>
            </div>

            {/* Apply CTA */}
            <div className="bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-2xl p-6 shadow-xl">
              <h3 className="text-[#023047] text-lg mb-2">Ready to Apply?</h3>
              <p className="text-[#023047]/80 text-sm mb-4">
                Start your career journey with us and gain valuable experience.
              </p>
              <button 
                onClick={() => navigateTo('internship-application')}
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
