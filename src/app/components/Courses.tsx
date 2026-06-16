import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Screen } from '../App';
import { Search, SlidersHorizontal, Grid3x3, List, Clock, MapPin, Video, Users, Star, Sparkles, Calendar, BookOpen, Award, Mail, Building2, User } from 'lucide-react';
import { useState } from 'react';

interface CoursesProps {
  navigateTo: (screen: Screen) => void;
}

type ViewMode = 'grid' | 'list';
type CourseTab = 'institutes' | 'trainers';

export function Courses({ navigateTo }: CoursesProps) {
  const [activeTab, setActiveTab] = useState<CourseTab>('institutes');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [showEnquiryModal, setShowEnquiryModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<string>('');
  const [filters, setFilters] = useState({
    course: 'all',
    mode: 'all',
    location: 'all',
    category: 'all',
    level: 'all'
  });

  const instituteCourses = [
    {
      id: '1',
      title: 'Full Stack Web Development Bootcamp',
      provider: 'TechAcademy Institute',
      providerType: 'Institute',
      category: 'Development',
      level: 'Intermediate',
      mode: 'Online',
      duration: '12 weeks',
      students: 2456,
      rating: 4.8,
      reviews: 892,
      price: '$499',
      location: 'Remote',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97',
      description: 'Learn modern web development with React, Node.js, and MongoDB. Build real-world projects.',
      tags: ['React', 'Node.js', 'MongoDB', 'JavaScript'],
      startDate: 'Jan 15, 2024',
      aiMatch: 95,
      established: '2015',
      totalCourses: 45,
      certification: 'Certified'
    },
    {
      id: '2',
      title: 'AI & Machine Learning Masterclass',
      provider: 'DataScience Academy',
      providerType: 'Institute',
      category: 'AI/ML',
      level: 'Advanced',
      mode: 'Offline',
      duration: '16 weeks',
      students: 1823,
      rating: 4.9,
      reviews: 654,
      price: '$799',
      location: 'San Francisco, CA',
      image: 'https://images.unsplash.com/photo-1555255707-c07966088b7b',
      description: 'Master AI algorithms, deep learning, and neural networks with hands-on projects.',
      tags: ['Python', 'TensorFlow', 'Deep Learning', 'AI'],
      startDate: 'Feb 1, 2024',
      aiMatch: 88,
      established: '2018',
      totalCourses: 32,
      certification: 'Certified'
    },
    {
      id: '3',
      title: 'UI/UX Design Professional Certificate',
      provider: 'Creative Design Institute',
      providerType: 'Institute',
      category: 'Design',
      level: 'Beginner',
      mode: 'Online',
      duration: '8 weeks',
      students: 3241,
      rating: 4.7,
      reviews: 1205,
      price: '$399',
      location: 'Remote',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5',
      description: 'Learn UI/UX design principles, Figma, user research, and prototyping techniques.',
      tags: ['Figma', 'UI Design', 'UX Research', 'Prototyping'],
      startDate: 'Jan 20, 2024',
      aiMatch: 92,
      established: '2017',
      totalCourses: 28,
      certification: 'Certified'
    },
    {
      id: '4',
      title: 'Data Science & Analytics Bootcamp',
      provider: 'Analytics Pro Institute',
      providerType: 'Institute',
      category: 'Data Science',
      level: 'Intermediate',
      mode: 'Hybrid',
      duration: '14 weeks',
      students: 1965,
      rating: 4.8,
      reviews: 743,
      price: '$649',
      location: 'New York, NY',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
      description: 'Comprehensive data science training covering Python, SQL, statistics, and visualization.',
      tags: ['Python', 'SQL', 'Pandas', 'Tableau'],
      startDate: 'Jan 25, 2024',
      aiMatch: 85,
      established: '2016',
      totalCourses: 38,
      certification: 'Certified'
    },
    {
      id: '5',
      title: 'Cybersecurity Fundamentals',
      provider: 'SecureNet Academy',
      providerType: 'Institute',
      category: 'Security',
      level: 'Beginner',
      mode: 'Offline',
      duration: '12 weeks',
      students: 1456,
      rating: 4.7,
      reviews: 432,
      price: '$599',
      location: 'Austin, TX',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b',
      description: 'Learn network security, ethical hacking, cryptography, and security best practices.',
      tags: ['Security', 'Networking', 'Ethical Hacking', 'Cryptography'],
      startDate: 'Feb 10, 2024',
      aiMatch: 78,
      established: '2019',
      totalCourses: 22,
      certification: 'Certified'
    },
    {
      id: '6',
      title: 'Cloud Computing with AWS',
      provider: 'Cloud Masters Institute',
      providerType: 'Institute',
      category: 'Cloud',
      level: 'Advanced',
      mode: 'Hybrid',
      duration: '10 weeks',
      students: 1789,
      rating: 4.9,
      reviews: 521,
      price: '$699',
      location: 'Seattle, WA',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa',
      description: 'Comprehensive AWS training covering EC2, S3, Lambda, and cloud architecture.',
      tags: ['AWS', 'Cloud', 'DevOps', 'Architecture'],
      startDate: 'Feb 15, 2024',
      aiMatch: 87,
      established: '2014',
      totalCourses: 41,
      certification: 'Certified'
    }
  ];

  const trainerCourses = [
    {
      id: '7',
      title: 'Mobile App Development with React Native',
      provider: 'John Davis',
      providerType: 'Personal Trainer',
      category: 'Development',
      level: 'Intermediate',
      mode: 'Online',
      duration: '10 weeks',
      students: 834,
      rating: 4.8,
      reviews: 267,
      price: '$449',
      location: 'Remote',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c',
      description: 'Build cross-platform mobile apps for iOS and Android using React Native.',
      tags: ['React Native', 'JavaScript', 'Mobile Dev', 'iOS', 'Android'],
      startDate: 'Feb 5, 2024',
      aiMatch: 90,
      experience: '12 years',
      specialization: 'Mobile Development',
      students_taught: 2500
    },
    {
      id: '8',
      title: 'Digital Marketing & SEO Mastery',
      provider: 'Rachel Green',
      providerType: 'Personal Trainer',
      category: 'Marketing',
      level: 'Beginner',
      mode: 'Online',
      duration: '6 weeks',
      students: 1523,
      rating: 4.6,
      reviews: 654,
      price: '$299',
      location: 'Remote',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f',
      description: 'Master digital marketing strategies, SEO, social media, and analytics.',
      tags: ['SEO', 'Marketing', 'Social Media', 'Analytics'],
      startDate: 'Jan 18, 2024',
      aiMatch: 82,
      experience: '8 years',
      specialization: 'Digital Marketing',
      students_taught: 3200
    },
    {
      id: '9',
      title: 'Advanced Python Programming',
      provider: 'Dr. Michael Chen',
      providerType: 'Personal Trainer',
      category: 'Development',
      level: 'Advanced',
      mode: 'Online',
      duration: '8 weeks',
      students: 956,
      rating: 4.9,
      reviews: 423,
      price: '$549',
      location: 'Remote',
      image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935',
      description: 'Deep dive into advanced Python concepts, design patterns, and best practices.',
      tags: ['Python', 'OOP', 'Design Patterns', 'Advanced'],
      startDate: 'Jan 22, 2024',
      aiMatch: 94,
      experience: '15 years',
      specialization: 'Software Engineering',
      students_taught: 4100
    },
    {
      id: '10',
      title: 'Graphic Design Fundamentals',
      provider: 'Emma Williams',
      providerType: 'Personal Trainer',
      category: 'Design',
      level: 'Beginner',
      mode: 'Online',
      duration: '6 weeks',
      students: 1234,
      rating: 4.7,
      reviews: 534,
      price: '$349',
      location: 'Remote',
      image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d',
      description: 'Learn graphic design principles, color theory, typography, and Adobe Creative Suite.',
      tags: ['Photoshop', 'Illustrator', 'Design', 'Typography'],
      startDate: 'Feb 1, 2024',
      aiMatch: 88,
      experience: '10 years',
      specialization: 'Graphic Design',
      students_taught: 2800
    },
    {
      id: '11',
      title: 'Business Analytics & Excel Mastery',
      provider: 'Alex Kumar',
      providerType: 'Personal Trainer',
      category: 'Data Science',
      level: 'Intermediate',
      mode: 'Online',
      duration: '7 weeks',
      students: 2156,
      rating: 4.8,
      reviews: 891,
      price: '$279',
      location: 'Remote',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
      description: 'Master Excel, Power BI, data visualization, and business analytics techniques.',
      tags: ['Excel', 'Power BI', 'Analytics', 'Data Viz'],
      startDate: 'Jan 28, 2024',
      aiMatch: 86,
      experience: '9 years',
      specialization: 'Business Analytics',
      students_taught: 3600
    },
    {
      id: '12',
      title: 'Content Writing & Copywriting Pro',
      provider: 'Lisa Anderson',
      providerType: 'Personal Trainer',
      category: 'Marketing',
      level: 'Beginner',
      mode: 'Online',
      duration: '5 weeks',
      students: 1876,
      rating: 4.5,
      reviews: 672,
      price: '$249',
      location: 'Remote',
      image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a',
      description: 'Learn professional content writing, copywriting, storytelling, and persuasive writing.',
      tags: ['Writing', 'Copywriting', 'Content', 'SEO Writing'],
      startDate: 'Feb 8, 2024',
      aiMatch: 79,
      experience: '11 years',
      specialization: 'Content Strategy',
      students_taught: 4200
    }
  ];

  const courses = activeTab === 'institutes' ? instituteCourses : trainerCourses;

  const handleEnquiry = (courseTitle: string) => {
    setSelectedCourse(courseTitle);
    setShowEnquiryModal(true);
  };

  const handleSubmitEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setShowEnquiryModal(false);
    // Handle enquiry submission
  };

  const getMatchColor = (match: number) => {
    if (match >= 90) return 'from-[#FFC300] to-[#ffdd57]';
    if (match >= 80) return 'from-[#023047] to-[#034563]';
    return 'from-[#6f6f6f] to-[#d3d3d3]';
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f6f6f6] to-[#ffffff]">
      <Sidebar currentScreen="courses" navigateTo={navigateTo} />
      
      <main className="flex-1 overflow-x-hidden">
        <TopBar navigateTo={navigateTo} />
        
        <div className="pt-20 px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-[#000000] text-2xl sm:text-3xl lg:text-4xl">Featured Courses</h1>
              <div className="w-10 h-10 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center shadow-lg">
                <Sparkles className="w-6 h-6 text-[#023047] animate-pulse" />
              </div>
            </div>
            <p className="text-[#6f6f6f]">Explore AI-recommended courses to boost your career</p>
          </div>

          {/* Tab Navigation */}
          <div className="mb-6">
            <div className="inline-flex bg-white border-2 border-[#d3d3d3] rounded-xl p-1 shadow-md">
              <button
                onClick={() => setActiveTab('institutes')}
                className={`px-8 py-3 rounded-lg transition-all font-medium flex items-center gap-2 ${
                  activeTab === 'institutes'
                    ? 'bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] shadow-lg'
                    : 'text-[#6f6f6f] hover:text-[#000000]'
                }`}
              >
                <Building2 className="w-5 h-5" />
                <span>Institutes</span>
                <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
                  activeTab === 'institutes' 
                    ? 'bg-[#000000]/20 text-[#000000]' 
                    : 'bg-[#d3d3d3]/30 text-[#6f6f6f]'
                }`}>
                  {instituteCourses.length}
                </span>
              </button>
              
              <button
                onClick={() => setActiveTab('trainers')}
                className={`px-8 py-3 rounded-lg transition-all font-medium flex items-center gap-2 ${
                  activeTab === 'trainers'
                    ? 'bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] shadow-lg'
                    : 'text-[#6f6f6f] hover:text-[#000000]'
                }`}
              >
                <User className="w-5 h-5" />
                <span>Personal Trainers</span>
                <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
                  activeTab === 'trainers' 
                    ? 'bg-[#000000]/20 text-[#000000]' 
                    : 'bg-[#d3d3d3]/30 text-[#6f6f6f]'
                }`}>
                  {trainerCourses.length}
                </span>
              </button>
            </div>
          </div>

          {/* Search & View Toggle */}
          <div className="mb-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative group">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#6f6f6f] group-focus-within:text-[#FFC300] transition-colors" />
                <input
                  type="text"
                  placeholder="Search courses, instructors, or topics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] shadow-sm transition-all"
                />
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="px-6 py-3 bg-gradient-to-r from-[#023047] to-[#034563] text-[#f6f6f6] rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2 font-medium transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  <SlidersHorizontal className="w-5 h-5" />
                  <span className="hidden sm:inline">Filters</span>
                </button>

                <div className="flex bg-white border-2 border-[#d3d3d3] rounded-xl overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`px-4 py-3 transition-all ${
                      viewMode === 'grid'
                        ? 'bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000]'
                        : 'text-[#6f6f6f] hover:bg-[#f6f6f6]'
                    }`}
                  >
                    <Grid3x3 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`px-4 py-3 transition-all ${
                      viewMode === 'list'
                        ? 'bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000]'
                        : 'text-[#6f6f6f] hover:bg-[#f6f6f6]'
                    }`}
                  >
                    <List className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Filters */}
            {showFilters && (
              <div className="mt-4 p-6 bg-white rounded-xl border-2 border-[#d3d3d3] shadow-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                  <div className="group">
                    <label className="block text-[#000000] mb-2 font-medium">Category</label>
                    <select
                      value={filters.category}
                      onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                      className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                    >
                      <option value="all">All Categories</option>
                      <option value="development">Development</option>
                      <option value="design">Design</option>
                      <option value="ai-ml">AI/ML</option>
                      <option value="data-science">Data Science</option>
                      <option value="marketing">Marketing</option>
                      <option value="security">Security</option>
                      <option value="cloud">Cloud</option>
                    </select>
                  </div>

                  <div className="group">
                    <label className="block text-[#000000] mb-2 font-medium">Mode</label>
                    <select
                      value={filters.mode}
                      onChange={(e) => setFilters({ ...filters, mode: e.target.value })}
                      className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                    >
                      <option value="all">All Modes</option>
                      <option value="online">Online</option>
                      <option value="offline">Offline</option>
                      <option value="hybrid">Hybrid</option>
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
                      <option value="remote">Remote</option>
                      <option value="sf">San Francisco, CA</option>
                      <option value="ny">New York, NY</option>
                      <option value="austin">Austin, TX</option>
                      <option value="seattle">Seattle, WA</option>
                    </select>
                  </div>

                  <div className="group">
                    <label className="block text-[#000000] mb-2 font-medium">Level</label>
                    <select
                      value={filters.level}
                      onChange={(e) => setFilters({ ...filters, level: e.target.value })}
                      className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                    >
                      <option value="all">All Levels</option>
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                  </div>

                  <div className="flex items-end">
                    <button
                      onClick={() => setFilters({ course: 'all', mode: 'all', location: 'all', category: 'all', level: 'all' })}
                      className="w-full px-4 py-3 bg-[#d3d3d3]/30 text-[#6f6f6f] rounded-xl hover:bg-[#d3d3d3]/50 transition-all font-medium"
                    >
                      Clear Filters
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Courses Grid/List */}
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-6'}>
            {courses.map((course) => (
              <div 
                key={course.id} 
                className={`bg-white rounded-2xl shadow-xl border border-[#d3d3d3]/30 hover:border-[#FFC300]/50 transition-all overflow-hidden group ${
                  viewMode === 'list' ? 'flex flex-col md:flex-row' : ''
                }`}
              >
                {/* Course Image */}
                <div className={`relative overflow-hidden ${viewMode === 'list' ? 'md:w-80 h-48 md:h-auto' : 'h-48'}`}>
                  <img 
                    src={course.image} 
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className={`px-3 py-1 bg-gradient-to-r ${getMatchColor(course.aiMatch)} text-white rounded-lg text-xs font-medium shadow-lg flex items-center gap-1`}>
                      <Sparkles className="w-3 h-3" />
                      {course.aiMatch}% Match
                    </span>
                    <span className="px-3 py-1 bg-[#000000]/80 backdrop-blur-sm text-[#FFC300] rounded-lg text-xs font-medium">
                      {course.mode}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <div className="flex items-center gap-1 px-2 py-1 bg-white/90 backdrop-blur-sm rounded-lg">
                      <Star className="w-4 h-4 text-[#FFC300] fill-current" />
                      <span className="text-[#000000] text-xs font-medium">{course.rating}</span>
                    </div>
                  </div>
                </div>

                {/* Course Content */}
                <div className={`p-6 flex-1 flex flex-col ${viewMode === 'list' ? 'justify-between' : ''}`}>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-3 py-1 bg-gradient-to-r from-[#023047]/10 to-[#034563]/10 text-[#023047] rounded-lg text-xs font-medium border border-[#023047]/20">
                        {course.category}
                      </span>
                      <span className="px-3 py-1 bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 text-[#FFC300] rounded-lg text-xs font-medium border border-[#FFC300]/20">
                        {course.level}
                      </span>
                    </div>

                    <h3 className="text-[#000000] mb-2 line-clamp-2">{course.title}</h3>
                    <p className="text-[#6f6f6f] text-sm mb-4 line-clamp-2">{course.description}</p>

                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 bg-gradient-to-r from-[#023047] to-[#034563] rounded-full flex items-center justify-center text-white text-xs">
                        {course.providerType === 'Institute' ? (
                          <Building2 className="w-4 h-4" />
                        ) : (
                          <User className="w-4 h-4" />
                        )}
                      </div>
                      <span className="text-[#6f6f6f] text-sm">{course.provider}</span>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {course.tags.slice(0, 3).map((tag, index) => (
                        <span 
                          key={index}
                          className="px-3 py-1 bg-[#f6f6f6] text-[#023047] rounded-lg text-xs border border-[#d3d3d3]/30"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                      <div className="flex items-center gap-2 text-[#6f6f6f]">
                        <Clock className="w-4 h-4 text-[#FFC300]" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[#6f6f6f]">
                        <Users className="w-4 h-4 text-[#FFC300]" />
                        <span>{course.students.toLocaleString()} students</span>
                      </div>
                      <div className="flex items-center gap-2 text-[#6f6f6f]">
                        <MapPin className="w-4 h-4 text-[#FFC300]" />
                        <span className="truncate">{course.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[#6f6f6f]">
                        <Calendar className="w-4 h-4 text-[#FFC300]" />
                        <span>{course.startDate}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-[#d3d3d3]/30">
                    <div>
                      <span className="text-[#023047] text-2xl font-semibold">{course.price}</span>
                    </div>
                    <button
                      onClick={() => handleEnquiry(course.title)}
                      className="px-6 py-3 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] rounded-xl hover:shadow-lg hover:shadow-[#FFC300]/30 transition-all transform hover:scale-105 active:scale-95 font-medium flex items-center gap-2"
                    >
                      <Mail className="w-4 h-4" />
                      Get Enquiry
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Enquiry Modal */}
      {showEnquiryModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full mx-auto shadow-2xl border-2 border-[#FFC300]/30">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center">
                  <Mail className="w-6 h-6 text-[#023047]" />
                </div>
                <div>
                  <h2 className="text-[#000000] text-2xl">Get Enquiry</h2>
                  <p className="text-[#6f6f6f] text-sm">We'll get back to you soon</p>
                </div>
              </div>
              <button
                onClick={() => setShowEnquiryModal(false)}
                className="text-[#6f6f6f] hover:text-[#023047] transition-all"
              >
                ×
              </button>
            </div>

            <div className="mb-6 p-4 bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 rounded-xl border border-[#FFC300]/20">
              <p className="text-[#023047] text-sm font-medium line-clamp-2">{selectedCourse}</p>
            </div>

            <form onSubmit={handleSubmitEnquiry} className="space-y-4">
              <div>
                <label className="block text-[#000000] mb-2 font-medium">Full Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-[#000000] mb-2 font-medium">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-[#000000] mb-2 font-medium">Phone Number</label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div>
                <label className="block text-[#000000] mb-2 font-medium">Message (Optional)</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all resize-none"
                  placeholder="Any specific questions or requirements?"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowEnquiryModal(false)}
                  className="flex-1 px-6 py-3 bg-white text-[#023047] border-2 border-[#023047] rounded-xl hover:bg-[#023047] hover:text-white transition-all font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-[#023047] to-[#034563] text-white rounded-xl hover:shadow-2xl hover:shadow-[#023047]/30 transition-all transform hover:scale-105 active:scale-95 font-medium"
                >
                  Submit Enquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}