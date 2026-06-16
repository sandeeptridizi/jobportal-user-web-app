import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Screen } from '../App';
import { 
  CheckCircle,
  Calendar,
  Clock,
  Video,
  Download,
  Mail,
  MessageSquare,
  Star,
  Sparkles,
  Home,
  ArrowRight
} from 'lucide-react';

interface PaymentSuccessProps {
  navigateTo: (screen: Screen) => void;
}

export function PaymentSuccess({ navigateTo }: PaymentSuccessProps) {
  const booking = {
    confirmationNumber: 'TUT-2024-12-16-001',
    tutor: {
      name: 'Sarah Johnson',
      title: 'Senior Software Engineer at Google',
      image: '👩‍💻'
    },
    date: 'Today - Dec 16, 2024',
    time: '02:00 PM - 03:00 PM',
    meetingLink: 'https://meet.jobportal.ai/session/abc123',
    amount: 143.25
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f6f6f6] to-[#ffffff]">
      <Sidebar currentScreen="interview-tutor" navigateTo={navigateTo} />
      
      <main className="flex-1 overflow-x-hidden">
        <TopBar navigateTo={navigateTo} />
        
        <div className="pt-20 px-4 sm:px-6 lg:px-8 pb-8">
          <div className="max-w-3xl mx-auto">
            {/* Success Animation */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-[#059669] to-[#047857] rounded-full mb-6 animate-bounce">
                <CheckCircle className="w-12 h-12 text-white" />
              </div>
              <h1 className="text-[#000000] text-3xl sm:text-4xl mb-3">Payment Successful!</h1>
              <p className="text-[#6f6f6f] text-lg">Your interview session has been booked</p>
            </div>

            {/* Booking Confirmation Card */}
            <div className="bg-white rounded-2xl shadow-xl border border-[#d3d3d3]/30 overflow-hidden mb-6">
              <div className="bg-gradient-to-r from-[#FFC300] to-[#ffdd57] p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-[#023047] font-medium text-lg">Booking Confirmation</h2>
                  <div className="px-4 py-2 bg-white rounded-xl text-[#023047] font-medium">
                    #{booking.confirmationNumber}
                  </div>
                </div>
              </div>

              <div className="p-8">
                {/* Tutor Info */}
                <div className="flex items-center gap-4 mb-8 pb-8 border-b border-[#d3d3d3]/30">
                  <div className="text-6xl">{booking.tutor.image}</div>
                  <div>
                    <h3 className="text-[#000000] text-xl font-medium mb-1">{booking.tutor.name}</h3>
                    <p className="text-[#6f6f6f]">{booking.tutor.title}</p>
                  </div>
                </div>

                {/* Session Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-[#023047]/10 to-[#034563]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-6 h-6 text-[#023047]" />
                    </div>
                    <div>
                      <h4 className="text-[#000000] font-medium mb-1">Date</h4>
                      <p className="text-[#6f6f6f]">{booking.date}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-[#023047]/10 to-[#034563]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-[#023047]" />
                    </div>
                    <div>
                      <h4 className="text-[#000000] font-medium mb-1">Time</h4>
                      <p className="text-[#6f6f6f]">{booking.time}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-[#FFC300]/20 to-[#ffdd57]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Video className="w-6 h-6 text-[#FFC300]" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-[#000000] font-medium mb-1">Meeting Link</h4>
                      <a href={booking.meetingLink} className="text-[#023047] hover:text-[#FFC300] transition-colors text-sm break-all">
                        {booking.meetingLink}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-[#059669]/10 to-[#047857]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-6 h-6 text-[#059669]" />
                    </div>
                    <div>
                      <h4 className="text-[#000000] font-medium mb-1">Amount Paid</h4>
                      <p className="text-[#059669] font-bold text-xl">${booking.amount}</p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <button className="px-6 py-3 bg-gradient-to-r from-[#023047] to-[#034563] text-white rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2 font-medium">
                    <Download className="w-5 h-5" />
                    <span>Download Receipt</span>
                  </button>

                  <button className="px-6 py-3 bg-white border-2 border-[#023047] text-[#023047] rounded-xl hover:bg-[#023047] hover:text-white transition-all flex items-center justify-center gap-2 font-medium">
                    <Mail className="w-5 h-5" />
                    <span>Email Confirmation</span>
                  </button>

                  <button className="px-6 py-3 bg-white border-2 border-[#FFC300] text-[#FFC300] rounded-xl hover:bg-[#FFC300] hover:text-[#000000] transition-all flex items-center justify-center gap-2 font-medium">
                    <MessageSquare className="w-5 h-5" />
                    <span>Message Tutor</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Next Steps */}
            <div className="bg-gradient-to-br from-[#023047] to-[#034563] rounded-2xl p-8 shadow-xl border border-[#FFC300]/30 mb-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-6 h-6 text-[#023047] animate-pulse" />
                </div>
                <div>
                  <h3 className="text-white text-xl font-medium mb-2">What's Next?</h3>
                  <p className="text-[#f6f6f6]/80">Prepare for an amazing interview preparation session</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="w-8 h-8 bg-[#FFC300] rounded-full flex items-center justify-center flex-shrink-0 font-bold text-[#023047]">
                    1
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Check Your Email</h4>
                    <p className="text-[#f6f6f6]/80 text-sm">We've sent you a confirmation email with all the details and meeting link</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="w-8 h-8 bg-[#FFC300] rounded-full flex items-center justify-center flex-shrink-0 font-bold text-[#023047]">
                    2
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Add to Calendar</h4>
                    <p className="text-[#f6f6f6]/80 text-sm">Don't forget to add this session to your calendar. We'll also send you reminders</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="w-8 h-8 bg-[#FFC300] rounded-full flex items-center justify-center flex-shrink-0 font-bold text-[#023047]">
                    3
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Prepare Your Questions</h4>
                    <p className="text-[#f6f6f6]/80 text-sm">Make a list of topics you want to cover and questions you want to ask</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="w-8 h-8 bg-[#FFC300] rounded-full flex items-center justify-center flex-shrink-0 font-bold text-[#023047]">
                    4
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Test Your Setup</h4>
                    <p className="text-[#f6f6f6]/80 text-sm">Check your internet connection, camera, and microphone before the session</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={() => navigateTo('dashboard')}
                className="px-8 py-4 bg-white border-2 border-[#023047] text-[#023047] rounded-xl hover:bg-[#023047] hover:text-white transition-all flex items-center justify-center gap-2 font-medium"
              >
                <Home className="w-5 h-5" />
                <span>Back to Dashboard</span>
              </button>

              <button
                onClick={() => navigateTo('interview-tutor')}
                className="px-8 py-4 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] rounded-xl hover:shadow-lg hover:shadow-[#FFC300]/30 transition-all flex items-center justify-center gap-2 font-medium transform hover:scale-105"
              >
                <span>Book Another Session</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Rate Experience Prompt */}
            <div className="mt-8 bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30 text-center">
              <Star className="w-12 h-12 text-[#FFC300] mx-auto mb-3" />
              <h3 className="text-[#000000] font-medium mb-2">After Your Session</h3>
              <p className="text-[#6f6f6f] text-sm mb-4">Don't forget to rate your experience and help other candidates</p>
              <div className="flex items-center justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button key={star} className="hover:scale-110 transition-transform">
                    <Star className="w-8 h-8 text-[#d3d3d3] hover:text-[#FFC300] hover:fill-current transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
