import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Screen } from '../App';
import { 
  ArrowLeft,
  Star,
  Globe,
  Briefcase,
  Award,
  Clock,
  DollarSign,
  TrendingUp,
  CheckCircle,
  Calendar,
  Video,
  MessageSquare,
  Share2,
  Heart,
  BookOpen,
  Target,
  Users
} from 'lucide-react';
import { useState } from 'react';

interface TutorDetailsProps {
  navigateTo: (screen: Screen) => void;
}

export function TutorDetails({ navigateTo }: TutorDetailsProps) {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedSlot, setSelectedSlot] = useState<string>('');

  // Mock tutor data
  const tutor = {
    id: '1',
    name: 'Sarah Johnson',
    title: 'Senior Software Engineer at Google',
    experience: 8,
    rating: 4.9,
    reviews: 127,
    price: 1200,
    languages: ['English', 'Spanish'],
    skills: ['React', 'TypeScript', 'System Design', 'Algorithms', 'Data Structures', 'JavaScript', 'Node.js'],
    jobTypes: ['Software Engineer', 'Frontend Developer', 'Full Stack Developer'],
    image: '👩‍💻',
    availability: 'Available Today',
    sessionsCompleted: 312,
    successRate: 94,
    bio: 'Former Google and Meta engineer with 8+ years of experience. Specialized in FAANG interview preparation. I have helped over 300 candidates land their dream jobs at top tech companies including Google, Amazon, Meta, Apple, and Microsoft.',
    verified: true,
    expertise: [
      'Technical coding interviews',
      'System design discussions',
      'Behavioral interview prep',
      'Resume review and optimization',
      'Career guidance and mentorship'
    ],
    education: 'MS Computer Science - Stanford University',
    previousCompanies: ['Google', 'Meta', 'Amazon'],
    certifications: ['AWS Solutions Architect', 'Certified Scrum Master']
  };

  // Available dates (next 7 days)
  const availableDates = [
    { date: '2024-12-16', day: 'Monday', label: 'Today' },
    { date: '2024-12-17', day: 'Tuesday', label: 'Tomorrow' },
    { date: '2024-12-18', day: 'Wednesday', label: 'Dec 18' },
    { date: '2024-12-19', day: 'Thursday', label: 'Dec 19' },
    { date: '2024-12-20', day: 'Friday', label: 'Dec 20' },
    { date: '2024-12-21', day: 'Saturday', label: 'Dec 21' },
    { date: '2024-12-22', day: 'Sunday', label: 'Dec 22' }
  ];

  // Time slots for selected date
  const timeSlots = [
    { time: '09:00 AM', available: true },
    { time: '10:00 AM', available: true },
    { time: '11:00 AM', available: false },
    { time: '12:00 PM', available: true },
    { time: '02:00 PM', available: true },
    { time: '03:00 PM', available: true },
    { time: '04:00 PM', available: false },
    { time: '05:00 PM', available: true },
    { time: '06:00 PM', available: true },
    { time: '07:00 PM', available: true }
  ];

  // Mock reviews
  const reviews = [
    {
      id: '1',
      name: 'John Smith',
      rating: 5,
      date: 'Dec 10, 2024',
      comment: 'Sarah is an exceptional tutor! She helped me prepare for my Google interview and I got the offer. Her insights on system design were invaluable.',
      verified: true
    },
    {
      id: '2',
      name: 'Maria Garcia',
      rating: 5,
      date: 'Dec 8, 2024',
      comment: 'Very knowledgeable and patient. The mock interview sessions were extremely helpful. Highly recommend!',
      verified: true
    },
    {
      id: '3',
      name: 'David Chen',
      rating: 4,
      date: 'Dec 5, 2024',
      comment: 'Great experience overall. Sarah provided detailed feedback and actionable advice. Worth every penny.',
      verified: true
    }
  ];

  const handleBooking = () => {
    if (selectedDate && selectedSlot) {
      navigateTo('tutor-payment');
    } else {
      alert('Please select both a date and time slot');
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f6f6f6] to-[#ffffff]">
      <Sidebar currentScreen="interview-tutor" navigateTo={navigateTo} />
      
      <main className="flex-1 overflow-x-hidden">
        <TopBar navigateTo={navigateTo} />
        
        <div className="pt-20 px-4 sm:px-6 lg:px-8 pb-8">
          {/* Header */}
          <div className="mb-6">
            <button
              onClick={() => navigateTo('interview-tutor')}
              className="flex items-center gap-2 text-[#6f6f6f] hover:text-[#023047] transition-colors mb-4"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Tutors</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Tutor Profile */}
            <div className="lg:col-span-2 space-y-6">
              {/* Profile Card */}
              <div className="bg-white rounded-2xl shadow-xl border border-[#d3d3d3]/30 overflow-hidden">
                <div className="bg-gradient-to-br from-[#023047] to-[#034563] p-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFC300]/10 rounded-full -mr-32 -mt-32"></div>
                  
                  <div className="relative flex flex-col sm:flex-row items-start gap-6">
                    <div className="text-8xl">{tutor.image}</div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h1 className="text-white text-2xl sm:text-3xl font-medium mb-2">{tutor.name}</h1>
                          <p className="text-[#f6f6f6]/90 text-lg mb-3">{tutor.title}</p>
                          
                          <div className="flex items-center gap-4 mb-4">
                            <div className="flex items-center gap-1">
                              <Star className="w-5 h-5 text-[#FFC300] fill-current" />
                              <span className="text-white font-medium text-lg">{tutor.rating}</span>
                              <span className="text-[#f6f6f6]/60">({tutor.reviews} reviews)</span>
                            </div>
                            <div className="flex items-center gap-1 text-[#f6f6f6]/80">
                              <Briefcase className="w-5 h-5" />
                              <span>{tutor.experience} years exp</span>
                            </div>
                          </div>
                        </div>
                        
                        {tutor.verified && (
                          <div className="flex items-center gap-1 px-3 py-1 bg-[#FFC300] rounded-lg">
                            <CheckCircle className="w-4 h-4 text-[#023047]" />
                            <span className="text-sm font-medium text-[#023047]">Verified</span>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-3">
                        <div className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-xl text-white">
                          <span className="font-medium">₹{tutor.price}/hr</span>
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-xl text-white">
                          <Users className="w-5 h-5 text-[#FFC300]" />
                          <span>{tutor.sessionsCompleted}+ sessions</span>
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-xl text-white">
                          <TrendingUp className="w-5 h-5 text-[#FFC300]" />
                          <span>{tutor.successRate}% success</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* About */}
                <div className="p-6 sm:p-8">
                  <h2 className="text-[#000000] text-xl mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-[#FFC300]" />
                    About
                  </h2>
                  <p className="text-[#6f6f6f] leading-relaxed mb-6">{tutor.bio}</p>

                  {/* Languages */}
                  <div className="mb-6">
                    <h3 className="text-[#000000] font-medium mb-3 flex items-center gap-2">
                      <Globe className="w-5 h-5 text-[#FFC300]" />
                      Languages
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {tutor.languages.map((lang, idx) => (
                        <span
                          key={idx}
                          className="px-4 py-2 bg-gradient-to-r from-[#023047]/10 to-[#034563]/10 text-[#023047] rounded-xl font-medium"
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="mb-6">
                    <h3 className="text-[#000000] font-medium mb-3 flex items-center gap-2">
                      <Target className="w-5 h-5 text-[#FFC300]" />
                      Skills & Expertise
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {tutor.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-4 py-2 bg-gradient-to-r from-[#FFC300]/20 to-[#ffdd57]/20 text-[#023047] rounded-xl font-medium border border-[#FFC300]/30"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Expertise Areas */}
                  <div className="mb-6">
                    <h3 className="text-[#000000] font-medium mb-3 flex items-center gap-2">
                      <Award className="w-5 h-5 text-[#FFC300]" />
                      What I Can Help With
                    </h3>
                    <div className="space-y-2">
                      {tutor.expertise.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-[#059669]" />
                          <span className="text-[#6f6f6f]">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Education & Companies */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-[#000000] font-medium mb-2">Education</h3>
                      <p className="text-[#6f6f6f]">{tutor.education}</p>
                    </div>
                    <div>
                      <h3 className="text-[#000000] font-medium mb-2">Previous Companies</h3>
                      <div className="flex flex-wrap gap-2">
                        {tutor.previousCompanies.map((company, idx) => (
                          <span key={idx} className="text-[#6f6f6f]">{company}{idx < tutor.previousCompanies.length - 1 && ','}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reviews Section */}
              <div className="bg-white rounded-2xl shadow-xl border border-[#d3d3d3]/30 p-6 sm:p-8">
                <h2 className="text-[#000000] text-xl mb-6 flex items-center gap-2">
                  <Star className="w-5 h-5 text-[#FFC300]" />
                  Reviews ({tutor.reviews})
                </h2>

                <div className="space-y-6">
                  {reviews.map(review => (
                    <div key={review.id} className="border-b border-[#d3d3d3]/30 pb-6 last:border-0 last:pb-0">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-[#000000] font-medium">{review.name}</h4>
                            {review.verified && (
                              <div className="flex items-center gap-1 px-2 py-0.5 bg-[#059669]/10 rounded text-xs text-[#059669]">
                                <CheckCircle className="w-3 h-3" />
                                <span>Verified</span>
                              </div>
                            )}
                          </div>
                          <p className="text-sm text-[#6f6f6f]">{review.date}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 text-[#FFC300] fill-current" />
                          ))}
                        </div>
                      </div>
                      <p className="text-[#6f6f6f]">{review.comment}</p>
                    </div>
                  ))}
                </div>

                <button className="w-full mt-6 py-3 bg-[#f6f6f6] text-[#023047] rounded-xl hover:bg-[#d3d3d3] transition-all font-medium">
                  View All Reviews
                </button>
              </div>
            </div>

            {/* Right Column - Booking */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-xl border border-[#d3d3d3]/30 p-6 sticky top-24">
                <h2 className="text-[#000000] text-xl mb-6 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#FFC300]" />
                  Book a Session
                </h2>

                {/* Select Date */}
                <div className="mb-6">
                  <h3 className="text-[#000000] font-medium mb-3">Select Date</h3>
                  <div className="space-y-2">
                    {availableDates.map(date => (
                      <button
                        key={date.date}
                        onClick={() => {
                          setSelectedDate(date.date);
                          setSelectedSlot('');
                        }}
                        className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                          selectedDate === date.date
                            ? 'border-[#FFC300] bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 shadow-lg'
                            : 'border-[#d3d3d3] hover:border-[#FFC300]/50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-[#000000] font-medium">{date.label}</div>
                            <div className="text-sm text-[#6f6f6f]">{date.day}</div>
                          </div>
                          {selectedDate === date.date && (
                            <CheckCircle className="w-5 h-5 text-[#FFC300]" />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Select Time Slot */}
                {selectedDate && (
                  <div className="mb-6">
                    <h3 className="text-[#000000] font-medium mb-3">Select Time</h3>
                    <div className="grid grid-cols-2 gap-2">
                      {timeSlots.map(slot => (
                        <button
                          key={slot.time}
                          onClick={() => slot.available && setSelectedSlot(slot.time)}
                          disabled={!slot.available}
                          className={`p-3 rounded-xl border-2 transition-all text-sm font-medium ${
                            !slot.available
                              ? 'border-[#d3d3d3] bg-[#f6f6f6] text-[#6f6f6f]/50 cursor-not-allowed'
                              : selectedSlot === slot.time
                              ? 'border-[#FFC300] bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#023047] shadow-lg'
                              : 'border-[#d3d3d3] hover:border-[#FFC300] text-[#000000]'
                          }`}
                        >
                          {slot.time}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Session Summary */}
                {selectedDate && selectedSlot && (
                  <div className="mb-6 p-4 bg-gradient-to-r from-[#f6f6f6] to-white rounded-xl border border-[#d3d3d3]/30">
                    <h3 className="text-[#000000] font-medium mb-3">Session Summary</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-[#6f6f6f]">Date:</span>
                        <span className="text-[#023047] font-medium">
                          {availableDates.find(d => d.date === selectedDate)?.label}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#6f6f6f]">Time:</span>
                        <span className="text-[#023047] font-medium">{selectedSlot}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#6f6f6f]">Duration:</span>
                        <span className="text-[#023047] font-medium">1 hour</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-[#d3d3d3]/30">
                        <span className="text-[#000000] font-medium">Total:</span>
                        <span className="text-[#023047] font-medium text-lg">₹{tutor.price}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Book Button */}
                <button
                  onClick={handleBooking}
                  disabled={!selectedDate || !selectedSlot}
                  className={`w-full py-4 rounded-xl font-medium flex items-center justify-center gap-2 transition-all ${
                    selectedDate && selectedSlot
                      ? 'bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] hover:shadow-lg hover:shadow-[#FFC300]/30 transform hover:scale-105'
                      : 'bg-[#d3d3d3] text-[#6f6f6f] cursor-not-allowed'
                  }`}
                >
                  <Video className="w-5 h-5" />
                  <span>Proceed to Payment</span>
                </button>

                <p className="text-xs text-[#6f6f6f] text-center mt-4">
                  You can cancel or reschedule up to 24 hours before the session
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}