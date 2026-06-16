import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Screen } from '../App';
import { 
  Video,
  Star,
  Globe,
  Briefcase,
  Code,
  Filter,
  Search,
  Award,
  Clock,
  DollarSign,
  TrendingUp,
  Users,
  CheckCircle,
  Sparkles,
  MessageSquare,
  Calendar,
  BookOpen
} from 'lucide-react';
import { useState } from 'react';

interface InterviewTutorProps {
  navigateTo: (screen: Screen) => void;
}

// Tutor interface
interface Tutor {
  id: string;
  name: string;
  title: string;
  experience: number;
  rating: number;
  reviews: number;
  price: number;
  languages: string[];
  skills: string[];
  jobTypes: string[];
  image: string;
  availability: string;
  sessionsCompleted: number;
  successRate: number;
  bio: string;
  verified: boolean;
}

export function InterviewTutor({ navigateTo }: InterviewTutorProps) {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedJobTypes, setSelectedJobTypes] = useState<string[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState<'all' | 'budget' | 'premium'>('all');
  const [sortBy, setSortBy] = useState<'rating' | 'price' | 'experience'>('rating');

  // Filter options
  const skills = [
    'React', 'TypeScript', 'Node.js', 'Python', 'Java', 'System Design',
    'Data Structures', 'Algorithms', 'Leadership', 'Product Management',
    'AWS', 'Docker', 'Kubernetes', 'Machine Learning', 'AI/ML'
  ];

  const jobTypes = [
    'Software Engineer', 'Frontend Developer', 'Backend Developer',
    'Full Stack Developer', 'DevOps Engineer', 'Data Scientist',
    'Product Manager', 'Engineering Manager', 'Technical Lead',
    'UI/UX Designer', 'Mobile Developer', 'Cloud Architect'
  ];

  const languages = [
    'English', 'Spanish', 'Mandarin', 'Hindi', 'French',
    'German', 'Japanese', 'Korean', 'Portuguese', 'Arabic'
  ];

  // Mock tutors data
  const tutors: Tutor[] = [
    {
      id: '1',
      name: 'Sarah Johnson',
      title: 'Senior Software Engineer at Google',
      experience: 8,
      rating: 4.9,
      reviews: 127,
      price: 1200,
      languages: ['English', 'Spanish'],
      skills: ['React', 'TypeScript', 'System Design', 'Algorithms'],
      jobTypes: ['Software Engineer', 'Frontend Developer', 'Full Stack Developer'],
      image: '👩‍💻',
      availability: 'Available Today',
      sessionsCompleted: 312,
      successRate: 94,
      bio: 'Former Google and Meta engineer with 8+ years of experience. Specialized in FAANG interview preparation.',
      verified: true
    },
    {
      id: '2',
      name: 'Michael Chen',
      title: 'Tech Lead at Amazon',
      experience: 12,
      rating: 5.0,
      reviews: 203,
      price: 1600,
      languages: ['English', 'Mandarin'],
      skills: ['Java', 'Python', 'System Design', 'Leadership', 'AWS'],
      jobTypes: ['Software Engineer', 'Technical Lead', 'Engineering Manager'],
      image: '👨‍💼',
      availability: 'Available Tomorrow',
      sessionsCompleted: 548,
      successRate: 97,
      bio: 'Amazon Tech Lead with expertise in system design and leadership interviews. 12 years at top tech companies.',
      verified: true
    },
    {
      id: '3',
      name: 'Priya Sharma',
      title: 'Staff Engineer at Microsoft',
      experience: 10,
      rating: 4.8,
      reviews: 156,
      price: 1400,
      languages: ['English', 'Hindi'],
      skills: ['Node.js', 'TypeScript', 'System Design', 'Cloud Architect', 'Azure'],
      jobTypes: ['Backend Developer', 'Full Stack Developer', 'Cloud Architect'],
      image: '👩‍🔬',
      availability: 'Available Today',
      sessionsCompleted: 421,
      successRate: 92,
      bio: 'Microsoft Staff Engineer specializing in backend systems and cloud architecture interviews.',
      verified: true
    },
    {
      id: '4',
      name: 'David Martinez',
      title: 'Engineering Manager at Meta',
      experience: 15,
      rating: 4.9,
      reviews: 189,
      price: 2000,
      languages: ['English', 'Spanish', 'Portuguese'],
      skills: ['Leadership', 'Product Management', 'System Design', 'React'],
      jobTypes: ['Engineering Manager', 'Technical Lead', 'Product Manager'],
      image: '👨‍🏫',
      availability: 'Available This Week',
      sessionsCompleted: 673,
      successRate: 96,
      bio: 'Meta Engineering Manager with 15 years of experience. Expert in leadership and behavioral interviews.',
      verified: true
    },
    {
      id: '5',
      name: 'Emily Wang',
      title: 'Principal Engineer at Netflix',
      experience: 11,
      rating: 5.0,
      reviews: 142,
      price: 1800,
      languages: ['English', 'Mandarin', 'Japanese'],
      skills: ['System Design', 'Algorithms', 'Machine Learning', 'Python'],
      jobTypes: ['Software Engineer', 'Data Scientist', 'ML Engineer'],
      image: '👩‍🎓',
      availability: 'Available Today',
      sessionsCompleted: 389,
      successRate: 98,
      bio: 'Netflix Principal Engineer. Specialized in ML/AI interviews and advanced system design.',
      verified: true
    },
    {
      id: '6',
      name: 'James Anderson',
      title: 'Senior DevOps Engineer at Apple',
      experience: 9,
      rating: 4.7,
      reviews: 98,
      price: 1300,
      languages: ['English', 'French'],
      skills: ['Docker', 'Kubernetes', 'AWS', 'DevOps', 'System Design'],
      jobTypes: ['DevOps Engineer', 'Cloud Architect', 'Backend Developer'],
      image: '👨‍🔧',
      availability: 'Available Tomorrow',
      sessionsCompleted: 267,
      successRate: 91,
      bio: 'Apple DevOps expert with deep knowledge of cloud infrastructure and container orchestration.',
      verified: true
    },
    {
      id: '7',
      name: 'Lisa Thompson',
      title: 'Product Manager at Airbnb',
      experience: 7,
      rating: 4.8,
      reviews: 134,
      price: 1450,
      languages: ['English', 'German'],
      skills: ['Product Management', 'Leadership', 'Data Structures'],
      jobTypes: ['Product Manager', 'Technical Lead'],
      image: '👩‍💼',
      availability: 'Available Today',
      sessionsCompleted: 301,
      successRate: 93,
      bio: 'Airbnb PM with experience in product strategy and technical product management interviews.',
      verified: true
    },
    {
      id: '8',
      name: 'Rahul Patel',
      title: 'Full Stack Architect at Uber',
      experience: 13,
      rating: 4.9,
      reviews: 176,
      price: 1500,
      languages: ['English', 'Hindi', 'French'],
      skills: ['React', 'Node.js', 'System Design', 'TypeScript', 'Algorithms'],
      jobTypes: ['Full Stack Developer', 'Software Engineer', 'Technical Lead'],
      image: '👨‍💻',
      availability: 'Available This Week',
      sessionsCompleted: 495,
      successRate: 95,
      bio: 'Uber Full Stack Architect. Expert in end-to-end interview preparation for full stack roles.',
      verified: true
    }
  ];

  // Filter tutors based on selections
  const filteredTutors = tutors.filter(tutor => {
    const matchesSkills = selectedSkills.length === 0 || 
      selectedSkills.some(skill => tutor.skills.includes(skill));
    
    const matchesJobTypes = selectedJobTypes.length === 0 || 
      selectedJobTypes.some(jobType => tutor.jobTypes.includes(jobType));
    
    const matchesLanguages = selectedLanguages.length === 0 || 
      selectedLanguages.some(lang => tutor.languages.includes(lang));
    
    const matchesSearch = searchQuery === '' || 
      tutor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tutor.title.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesPrice = 
      priceRange === 'all' ||
      (priceRange === 'budget' && tutor.price <= 150) ||
      (priceRange === 'premium' && tutor.price > 150);

    return matchesSkills && matchesJobTypes && matchesLanguages && matchesSearch && matchesPrice;
  }).sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'price') return a.price - b.price;
    if (sortBy === 'experience') return b.experience - a.experience;
    return 0;
  });

  const toggleFilter = (filterArray: string[], setFilterArray: (arr: string[]) => void, value: string) => {
    if (filterArray.includes(value)) {
      setFilterArray(filterArray.filter(item => item !== value));
    } else {
      setFilterArray([...filterArray, value]);
    }
  };

  const clearAllFilters = () => {
    setSelectedSkills([]);
    setSelectedJobTypes([]);
    setSelectedLanguages([]);
    setSearchQuery('');
    setPriceRange('all');
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f6f6f6] to-[#ffffff]">
      <Sidebar currentScreen="interview-tutor" navigateTo={navigateTo} />
      
      <main className="flex-1 overflow-x-hidden">
        <TopBar navigateTo={navigateTo} />
        
        <div className="pt-20 px-4 sm:px-6 lg:px-8 pb-8">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-[#000000] text-2xl sm:text-3xl">Interview Tutor</h1>
              <div className="w-10 h-10 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center shadow-lg">
                <Video className="w-6 h-6 text-[#023047] animate-pulse" />
              </div>
            </div>
            <p className="text-[#6f6f6f]">Connect with expert tutors for personalized interview preparation</p>
          </div>

          {/* Stats Banner */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-br from-[#023047] to-[#034563] rounded-2xl p-6 shadow-xl">
              <Users className="w-8 h-8 text-[#FFC300] mb-2" />
              <div className="text-2xl font-bold text-white mb-1">{tutors.length}+</div>
              <div className="text-[#f6f6f6]/80 text-sm">Expert Tutors</div>
            </div>
            
            <div className="bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-2xl p-6 shadow-xl">
              <Award className="w-8 h-8 text-[#023047] mb-2" />
              <div className="text-2xl font-bold text-[#023047] mb-1">95%</div>
              <div className="text-[#000000]/80 text-sm">Success Rate</div>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
              <BookOpen className="w-8 h-8 text-[#023047] mb-2" />
              <div className="text-2xl font-bold text-[#023047] mb-1">3,500+</div>
              <div className="text-[#6f6f6f] text-sm">Sessions Done</div>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
              <Star className="w-8 h-8 text-[#FFC300] mb-2" />
              <div className="text-2xl font-bold text-[#FFC300] mb-1">4.9</div>
              <div className="text-[#6f6f6f] text-sm">Avg Rating</div>
            </div>
          </div>

          {/* Search and Sort */}
          <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30 mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#6f6f6f]" />
                <input
                  type="text"
                  placeholder="Search tutors by name or company..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-[#f6f6f6] border-2 border-transparent rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                />
              </div>

              <div className="flex gap-3">
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value as any)}
                  className="px-4 py-3 bg-[#f6f6f6] border-2 border-transparent rounded-xl focus:outline-none focus:border-[#FFC300] text-[#000000] cursor-pointer"
                >
                  <option value="all">All Prices</option>
                  <option value="budget">Budget (≤$150)</option>
                  <option value="premium">Premium (&gt;$150)</option>
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-4 py-3 bg-[#f6f6f6] border-2 border-transparent rounded-xl focus:outline-none focus:border-[#FFC300] text-[#000000] cursor-pointer"
                >
                  <option value="rating">Sort by Rating</option>
                  <option value="price">Sort by Price</option>
                  <option value="experience">Sort by Experience</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30 sticky top-24">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <Filter className="w-5 h-5 text-[#FFC300]" />
                    <h3 className="text-[#000000] font-medium">Filters</h3>
                  </div>
                  <button
                    onClick={clearAllFilters}
                    className="text-[#6f6f6f] hover:text-[#023047] text-sm transition-colors"
                  >
                    Clear All
                  </button>
                </div>

                {/* Skills Filter */}
                <div className="mb-6">
                  <h4 className="text-[#000000] mb-3 flex items-center gap-2">
                    <Code className="w-4 h-4 text-[#FFC300]" />
                    <span className="font-medium">Skills</span>
                  </h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                    {skills.map(skill => (
                      <label key={skill} className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={selectedSkills.includes(skill)}
                          onChange={() => toggleFilter(selectedSkills, setSelectedSkills, skill)}
                          className="w-4 h-4 rounded border-[#d3d3d3] text-[#FFC300] focus:ring-[#FFC300] cursor-pointer"
                        />
                        <span className="text-sm text-[#6f6f6f] group-hover:text-[#000000] transition-colors">
                          {skill}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Job Types Filter */}
                <div className="mb-6">
                  <h4 className="text-[#000000] mb-3 flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-[#FFC300]" />
                    <span className="font-medium">Job Types</span>
                  </h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                    {jobTypes.map(jobType => (
                      <label key={jobType} className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={selectedJobTypes.includes(jobType)}
                          onChange={() => toggleFilter(selectedJobTypes, setSelectedJobTypes, jobType)}
                          className="w-4 h-4 rounded border-[#d3d3d3] text-[#FFC300] focus:ring-[#FFC300] cursor-pointer"
                        />
                        <span className="text-sm text-[#6f6f6f] group-hover:text-[#000000] transition-colors">
                          {jobType}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Languages Filter */}
                <div>
                  <h4 className="text-[#000000] mb-3 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#FFC300]" />
                    <span className="font-medium">Languages</span>
                  </h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                    {languages.map(language => (
                      <label key={language} className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={selectedLanguages.includes(language)}
                          onChange={() => toggleFilter(selectedLanguages, setSelectedLanguages, language)}
                          className="w-4 h-4 rounded border-[#d3d3d3] text-[#FFC300] focus:ring-[#FFC300] cursor-pointer"
                        />
                        <span className="text-sm text-[#6f6f6f] group-hover:text-[#000000] transition-colors">
                          {language}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Tutors Grid */}
            <div className="lg:col-span-3">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-[#6f6f6f]">
                  Found <span className="font-medium text-[#023047]">{filteredTutors.length}</span> tutors
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredTutors.map(tutor => (
                  <div
                    key={tutor.id}
                    className="bg-white rounded-2xl shadow-xl border border-[#d3d3d3]/30 overflow-hidden hover:border-[#FFC300]/50 transition-all group cursor-pointer"
                    onClick={() => navigateTo('tutor-details')}
                  >
                    {/* Tutor Header */}
                    <div className="bg-gradient-to-br from-[#023047] to-[#034563] p-6 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFC300]/10 rounded-full -mr-16 -mt-16"></div>
                      
                      <div className="flex items-start justify-between mb-4 relative">
                        <div className="text-6xl">{tutor.image}</div>
                        {tutor.verified && (
                          <div className="flex items-center gap-1 px-2 py-1 bg-[#FFC300] rounded-lg">
                            <CheckCircle className="w-3 h-3 text-[#023047]" />
                            <span className="text-xs font-medium text-[#023047]">Verified</span>
                          </div>
                        )}
                      </div>

                      <h3 className="text-white font-medium mb-1">{tutor.name}</h3>
                      <p className="text-[#f6f6f6]/80 text-sm mb-3">{tutor.title}</p>

                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1 text-[#FFC300]">
                          <Star className="w-4 h-4 fill-current" />
                          <span className="text-white font-medium">{tutor.rating}</span>
                          <span className="text-[#f6f6f6]/60">({tutor.reviews})</span>
                        </div>
                        <div className="flex items-center gap-1 text-[#f6f6f6]/80">
                          <Briefcase className="w-4 h-4" />
                          <span>{tutor.experience} yrs</span>
                        </div>
                      </div>
                    </div>

                    {/* Tutor Details */}
                    <div className="p-6">
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm text-[#6f6f6f]">Languages</span>
                          <div className="flex gap-1">
                            {tutor.languages.map((lang, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-1 bg-gradient-to-r from-[#023047]/10 to-[#034563]/10 text-[#023047] rounded-lg text-xs"
                              >
                                {lang}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm text-[#6f6f6f]">Price</span>
                          <div className="flex items-center gap-1 text-[#023047] font-medium">
                            <span>₹{tutor.price}/hr</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm text-[#6f6f6f]">Sessions</span>
                          <span className="text-[#023047] font-medium">{tutor.sessionsCompleted}+</span>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-sm text-[#6f6f6f]">Success Rate</span>
                          <div className="flex items-center gap-1">
                            <TrendingUp className="w-4 h-4 text-[#059669]" />
                            <span className="text-[#059669] font-medium">{tutor.successRate}%</span>
                          </div>
                        </div>
                      </div>

                      {/* Skills Tags */}
                      <div className="mb-4">
                        <div className="flex flex-wrap gap-2">
                          {tutor.skills.slice(0, 4).map((skill, idx) => (
                            <span
                              key={idx}
                              className="px-3 py-1 bg-gradient-to-r from-[#FFC300]/20 to-[#ffdd57]/20 text-[#023047] rounded-lg text-xs font-medium border border-[#FFC300]/30"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Availability */}
                      <div className="mb-4 flex items-center gap-2 text-sm">
                        <Clock className="w-4 h-4 text-[#059669]" />
                        <span className="text-[#059669] font-medium">{tutor.availability}</span>
                      </div>

                      {/* Book Button */}
                      <button className="w-full py-3 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] rounded-xl hover:shadow-lg hover:shadow-[#FFC300]/30 transition-all font-medium flex items-center justify-center gap-2 group-hover:scale-105 transform duration-200">
                        <Calendar className="w-5 h-5" />
                        <span>Book Session</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {filteredTutors.length === 0 && (
                <div className="text-center py-16 bg-white rounded-2xl shadow-xl border border-[#d3d3d3]/30">
                  <div className="w-20 h-20 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Search className="w-10 h-10 text-[#023047]" />
                  </div>
                  <h3 className="text-[#000000] text-xl mb-2">No tutors found</h3>
                  <p className="text-[#6f6f6f] mb-4">Try adjusting your filters or search query</p>
                  <button
                    onClick={clearAllFilters}
                    className="px-6 py-3 bg-gradient-to-r from-[#023047] to-[#034563] text-white rounded-xl hover:shadow-lg transition-all"
                  >
                    Clear All Filters
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* AI Tips */}
          <div className="mt-8 bg-gradient-to-br from-[#023047] to-[#034563] rounded-2xl p-6 sm:p-8 shadow-xl border border-[#FFC300]/30">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-6 h-6 text-[#023047] animate-pulse" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-medium mb-2">AI Interview Preparation Tips</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[#f6f6f6]/80 text-sm">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-[#FFC300] flex-shrink-0 mt-0.5" />
                    <span>Book mock interviews 1-2 weeks before your actual interview</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-[#FFC300] flex-shrink-0 mt-0.5" />
                    <span>Choose tutors who work at your target companies</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-[#FFC300] flex-shrink-0 mt-0.5" />
                    <span>Practice with multiple tutors to get diverse perspectives</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-[#FFC300] flex-shrink-0 mt-0.5" />
                    <span>Request recorded sessions for later review and improvement</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}