import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Screen } from '../App';
import { 
  Building2, 
  MapPin, 
  Calendar, 
  ArrowLeft, 
  Sparkles, 
  TrendingUp, 
  Briefcase, 
  Clock,
  DollarSign,
  Users,
  CheckCircle2,
  XCircle,
  AlertCircle,
  FileText,
  Mail,
  Phone,
  Globe,
  Target,
  Award,
  BookOpen,
  Code,
  Zap,
  MessageSquare
} from 'lucide-react';

interface ApplicationDetailsProps {
  navigateTo: (screen: Screen) => void;
  applicationData?: any;
}

export function ApplicationDetails({ navigateTo, applicationData }: ApplicationDetailsProps) {
  // Default data if none is provided
  const application = applicationData || {
    id: '1',
    company: 'TechCorp Inc.',
    position: 'Senior Frontend Developer',
    location: 'San Francisco, CA',
    appliedDate: '2024-11-28',
    status: 'Under Review',
    salary: '$120k - $160k',
    match: 95,
    type: 'Full-time',
    experience: '5+ years',
    employmentType: 'Remote',
    companySize: '500-1000 employees',
    industry: 'Technology, Software',
    companyWebsite: 'www.techcorp.com',
    companyEmail: 'careers@techcorp.com',
    companyPhone: '+1 (555) 123-4567'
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

  const timeline = [
    {
      date: '2024-11-28',
      title: 'Application Submitted',
      description: 'Your application has been successfully submitted',
      status: 'completed',
      icon: CheckCircle2
    },
    {
      date: '2024-11-29',
      title: 'Application Under Review',
      description: 'HR team is reviewing your application',
      status: 'active',
      icon: AlertCircle
    },
    {
      date: 'Pending',
      title: 'Technical Interview',
      description: 'Scheduled interview with the technical team',
      status: 'pending',
      icon: Users
    },
    {
      date: 'Pending',
      title: 'Final Decision',
      description: 'Final hiring decision',
      status: 'pending',
      icon: Award
    }
  ];

  const requirements = [
    '5+ years of experience in React and modern JavaScript',
    'Strong understanding of TypeScript',
    'Experience with state management (Redux, MobX, or similar)',
    'Knowledge of RESTful APIs and GraphQL',
    'Excellent problem-solving and communication skills',
    'Bachelor\'s degree in Computer Science or related field'
  ];

  const responsibilities = [
    'Develop and maintain scalable web applications',
    'Collaborate with cross-functional teams',
    'Write clean, maintainable code',
    'Participate in code reviews',
    'Mentor junior developers',
    'Stay updated with latest technologies'
  ];

  const skillsMatch = [
    { skill: 'React', match: 98, required: true },
    { skill: 'TypeScript', match: 95, required: true },
    { skill: 'Node.js', match: 90, required: false },
    { skill: 'GraphQL', match: 85, required: true },
    { skill: 'Testing', match: 92, required: false },
    { skill: 'CI/CD', match: 88, required: false }
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f6f6f6] to-[#ffffff]">
      <Sidebar currentScreen="applied-jobs" navigateTo={navigateTo} />
      
      <main className="flex-1 overflow-x-hidden">
        <TopBar navigateTo={navigateTo} />
        
        <div className="pt-20 px-4 sm:px-6 lg:px-8 pb-8">
          {/* Back Button */}
          <button
            onClick={() => navigateTo('applied-jobs')}
            className="flex items-center gap-2 text-[#023047] hover:text-[#FFC300] transition-all mb-6 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Applications</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Job Header Card */}
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#023047] to-[#034563] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Building2 className="w-8 h-8 text-[#FFC300]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h1 className="text-[#000000] text-xl sm:text-2xl">{application.position}</h1>
                      <span className={`px-4 py-1.5 rounded-xl text-sm shadow-lg ${getStatusColor(application.status)}`}>
                        {application.status}
                      </span>
                    </div>
                    <p className="text-[#6f6f6f] text-lg mb-3">{application.company}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-[#6f6f6f]">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{application.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4" />
                        <span>{application.type}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{application.experience}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* AI Match Score */}
                <div className="bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 rounded-xl p-4 border border-[#FFC300]/30">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-[#FFC300]" />
                      <span className="text-[#023047] font-medium">AI Match Analysis</span>
                    </div>
                    <div className="flex items-center gap-2 bg-gradient-to-r from-[#023047] to-[#034563] px-4 py-1.5 rounded-lg">
                      <TrendingUp className="w-4 h-4 text-[#FFC300]" />
                      <span className="text-[#f6f6f6] font-semibold">{application.match}% Match</span>
                    </div>
                  </div>
                  <div className="w-full bg-[#d3d3d3]/30 rounded-full h-3 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#023047] via-[#FFC300] to-[#FFC300] rounded-full transition-all duration-1000"
                      style={{ width: `${application.match}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Application Timeline */}
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
                <div className="flex items-center gap-2 mb-6">
                  <Target className="w-5 h-5 text-[#FFC300]" />
                  <h2 className="text-[#000000] text-xl">Application Timeline</h2>
                </div>
                <div className="space-y-4">
                  {timeline.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <div key={index} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                            item.status === 'completed' 
                              ? 'bg-gradient-to-br from-[#FFC300] to-[#ffdd57]' 
                              : item.status === 'active'
                              ? 'bg-gradient-to-br from-[#023047] to-[#034563]'
                              : 'bg-[#d3d3d3]/50'
                          }`}>
                            <Icon className={`w-5 h-5 ${
                              item.status === 'completed' || item.status === 'active'
                                ? 'text-[#f6f6f6]'
                                : 'text-[#6f6f6f]'
                            }`} />
                          </div>
                          {index < timeline.length - 1 && (
                            <div className={`w-0.5 h-16 ${
                              item.status === 'completed' 
                                ? 'bg-[#FFC300]' 
                                : 'bg-[#d3d3d3]/50'
                            }`} />
                          )}
                        </div>
                        <div className="flex-1 pb-8">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="text-[#000000] font-medium">{item.title}</h3>
                            <span className="text-[#6f6f6f] text-sm">{item.date}</span>
                          </div>
                          <p className="text-[#6f6f6f] text-sm">{item.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Job Description */}
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
                <div className="flex items-center gap-2 mb-4">
                  <FileText className="w-5 h-5 text-[#FFC300]" />
                  <h2 className="text-[#000000] text-xl">Job Requirements</h2>
                </div>
                <ul className="space-y-3">
                  {requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#FFC300] flex-shrink-0 mt-0.5" />
                      <span className="text-[#6f6f6f]">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Responsibilities */}
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
                <div className="flex items-center gap-2 mb-4">
                  <BookOpen className="w-5 h-5 text-[#FFC300]" />
                  <h2 className="text-[#000000] text-xl">Key Responsibilities</h2>
                </div>
                <ul className="space-y-3">
                  {responsibilities.map((resp, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Zap className="w-5 h-5 text-[#023047] flex-shrink-0 mt-0.5" />
                      <span className="text-[#6f6f6f]">{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Info */}
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
                <h3 className="text-[#000000] font-medium mb-4">Quick Information</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <DollarSign className="w-4 h-4 text-[#FFC300]" />
                      <span className="text-[#6f6f6f] text-sm">Salary Range</span>
                    </div>
                    <p className="text-[#023047] font-medium ml-6">{application.salary}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Calendar className="w-4 h-4 text-[#FFC300]" />
                      <span className="text-[#6f6f6f] text-sm">Applied Date</span>
                    </div>
                    <p className="text-[#023047] font-medium ml-6">
                      {new Date(application.appliedDate).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Clock className="w-4 h-4 text-[#FFC300]" />
                      <span className="text-[#6f6f6f] text-sm">Employment Type</span>
                    </div>
                    <p className="text-[#023047] font-medium ml-6">{application.employmentType}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Users className="w-4 h-4 text-[#FFC300]" />
                      <span className="text-[#6f6f6f] text-sm">Company Size</span>
                    </div>
                    <p className="text-[#023047] font-medium ml-6">{application.companySize}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Building2 className="w-4 h-4 text-[#FFC300]" />
                      <span className="text-[#6f6f6f] text-sm">Industry</span>
                    </div>
                    <p className="text-[#023047] font-medium ml-6">{application.industry}</p>
                  </div>
                </div>
              </div>

              {/* Skills Match Breakdown */}
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
                <div className="flex items-center gap-2 mb-4">
                  <Code className="w-5 h-5 text-[#FFC300]" />
                  <h3 className="text-[#000000] font-medium">Skills Match</h3>
                </div>
                <div className="space-y-4">
                  {skillsMatch.map((skill, index) => (
                    <div key={index}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-[#000000] text-sm">{skill.skill}</span>
                          {skill.required && (
                            <span className="text-[10px] bg-[#FFC300]/20 text-[#023047] px-2 py-0.5 rounded">Required</span>
                          )}
                        </div>
                        <span className="text-[#023047] text-sm font-medium">{skill.match}%</span>
                      </div>
                      <div className="w-full bg-[#d3d3d3]/30 rounded-full h-2">
                        <div 
                          className={`h-full rounded-full ${
                            skill.match >= 90 
                              ? 'bg-gradient-to-r from-[#FFC300] to-[#ffdd57]' 
                              : skill.match >= 80
                              ? 'bg-gradient-to-r from-[#023047] to-[#034563]'
                              : 'bg-[#6f6f6f]'
                          }`}
                          style={{ width: `${skill.match}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Company Contact */}
              <div className="bg-gradient-to-br from-[#023047] to-[#034563] rounded-2xl p-6 shadow-xl">
                <h3 className="text-[#f6f6f6] font-medium mb-4">Company Contact</h3>
                <div className="space-y-3">
                  <a href={`https://${application.companyWebsite}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-[#f6f6f6]/80 hover:text-[#FFC300] transition-colors group">
                    <Globe className="w-4 h-4" />
                    <span className="text-sm group-hover:underline">{application.companyWebsite}</span>
                  </a>
                  <a href={`mailto:${application.companyEmail}`} className="flex items-center gap-3 text-[#f6f6f6]/80 hover:text-[#FFC300] transition-colors group">
                    <Mail className="w-4 h-4" />
                    <span className="text-sm group-hover:underline">{application.companyEmail}</span>
                  </a>
                  <a href={`tel:${application.companyPhone}`} className="flex items-center gap-3 text-[#f6f6f6]/80 hover:text-[#FFC300] transition-colors group">
                    <Phone className="w-4 h-4" />
                    <span className="text-sm group-hover:underline">{application.companyPhone}</span>
                  </a>
                </div>
              </div>

              {/* Actions */}
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30 space-y-3">
                <button 
                  onClick={() => navigateTo('company-view')}
                  className="w-full bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] px-6 py-3 rounded-xl hover:shadow-lg hover:shadow-[#FFC300]/30 transition-all transform hover:scale-105 font-medium"
                >
                  View Company Profile
                </button>
                <button 
                  onClick={() => navigateTo('contact-recruiter')}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 text-[#023047] border-2 border-[#023047] rounded-xl hover:bg-[#023047] hover:text-[#f6f6f6] transition-all transform hover:scale-105 font-medium"
                >
                  <MessageSquare className="w-4 h-4" />
                  Contact Recruiter
                </button>
                <button 
                  onClick={() => navigateTo('withdraw-application')}
                  className="w-full px-6 py-3 text-[#6f6f6f] border-2 border-[#d3d3d3] rounded-xl hover:border-[#023047] hover:text-[#023047] transition-all font-medium"
                >
                  Withdraw Application
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
