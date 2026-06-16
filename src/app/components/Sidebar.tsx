import { 
  Home, 
  Briefcase, 
  Building2, 
  FileCheck, 
  Sparkles, 
  Compass, 
  MessageSquare, 
  Settings, 
  User, 
  LogOut,
  ChevronRight,
  GraduationCap,
  Zap,
  FileUser,
  Users,
  Brain,
  AlertTriangle,
  X,
  Crown,
  Shield,
  Check,
  FileText,
  Calendar,
  Headphones,
  CreditCard,
  Loader2,
  CheckCircle2,
  Smartphone,
  Lock,
  Video
} from 'lucide-react';
import { Screen } from '../App';
import { useState } from 'react';

interface SidebarProps {
  currentScreen: Screen;
  navigateTo: (screen: Screen) => void;
}

type PaymentStatus = 'idle' | 'processing' | 'success';
type SelectedPlan = 'elite' | 'pro' | null;

export function Sidebar({ currentScreen, navigateTo }: SidebarProps) {
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>('idle');
  const [selectedPlan, setSelectedPlan] = useState<SelectedPlan>(null);

  const handleChoosePlan = (plan: 'elite' | 'pro') => {
    setSelectedPlan(plan);
    setPaymentStatus('processing');
    setShowUpgradeModal(false);

    // Simulate payment processing
    setTimeout(() => {
      setPaymentStatus('success');
    }, 3000);
  };

  const handleClosePaymentSuccess = () => {
    setPaymentStatus('idle');
    setSelectedPlan(null);
  };

  const menuItems = [
    { icon: Home, label: 'Control Hub', screen: 'dashboard' as Screen },
    { icon: Compass, label: 'Explore Jobs', screen: 'job-listings' as Screen },
    { icon: Briefcase, label: 'Internship Hub', screen: 'internships' as Screen },
    { icon: Zap, label: 'Freelance Gigs', screen: 'freelancing' as Screen },
    { icon: Sparkles, label: 'AI Smart Picks', screen: 'matched-jobs' as Screen, badge: '12' },
    { icon: FileCheck, label: 'My Applications', screen: 'applied-jobs' as Screen },
    { icon: Building2, label: 'Top Growing', screen: 'applied-companies' as Screen },
    { icon: GraduationCap, label: 'Learning Center', screen: 'courses' as Screen },
    { icon: Video, label: 'Interview Tutor', screen: 'interview-tutor' as Screen },
    { icon: FileUser, label: 'My Resume', screen: 'resume-builder' as Screen },
  ];

  return (
    <aside className="w-72 bg-[#000000] min-h-screen flex flex-col border-r border-[#d3d3d3]/10 relative overflow-hidden">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#023047]/5 via-transparent to-transparent pointer-events-none"></div>
      
      {/* Logo */}
      <div className="p-6 relative z-10">
        <div className="flex items-center gap-3">
          {/* AI Swastik Logo with Neural Network Effect */}
          <div className="relative w-12 h-12">
            <div className="absolute inset-0 bg-gradient-to-br from-[#FFC300] via-[#023047] to-[#FFC300] rounded-xl animate-pulse opacity-20 blur-sm"></div>
            <div className="relative w-12 h-12 bg-gradient-to-br from-[#023047] via-[#FFC300]/30 to-[#023047] rounded-xl flex items-center justify-center shadow-lg shadow-[#FFC300]/30 border border-[#FFC300]/20">
              {/* Swastik Symbol */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#FFC300]">
                <path d="M12 2V10H20V14H12V22H8V14H0V10H8V2H12Z" fill="currentColor" opacity="0.3"/>
                <path d="M20 10H14V4H16V8H20V10Z" fill="currentColor"/>
                <path d="M10 14H4V20H2V12H10V14Z" fill="currentColor"/>
                <path d="M14 14V20H10V18H12V14H14Z" fill="currentColor"/>
                <path d="M4 10V4H8V6H6V10H4Z" fill="currentColor"/>
              </svg>
              <Sparkles className="w-3 h-3 text-[#FFC300] absolute -top-1 -right-1 animate-pulse" />
            </div>
          </div>
          <div>
            <h1 className="text-[#f6f6f6] font-semibold tracking-tight">
              <span className="bg-gradient-to-r from-[#FFC300] via-[#f6f6f6] to-[#FFC300] bg-clip-text text-transparent">AI</span>
              <span className="text-[#f6f6f6]">CareerHub</span>
            </h1>
            <div className="flex items-center gap-1 mt-0.5">
              <div className="w-1 h-1 rounded-full bg-[#FFC300] animate-pulse"></div>
              <span className="text-[#6f6f6f] text-[10px] tracking-wider uppercase">Smart Job Matching</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-3 py-4 relative z-10">
        <div className="mb-6">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.screen;
            
            return (
              <button
                key={item.screen}
                onClick={() => navigateTo(item.screen)}
                className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl mb-1 transition-all duration-200 group ${
                  isActive 
                    ? 'bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] shadow-lg shadow-[#FFC300]/20' 
                    : 'text-[#d3d3d3] hover:bg-[#d3d3d3]/5 hover:text-[#f6f6f6]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${isActive ? '' : 'group-hover:scale-110 transition-transform'}`} />
                  <span className="font-medium">{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    isActive 
                      ? 'bg-[#000000]/20 text-[#000000]' 
                      : 'bg-[#FFC300] text-[#000000]'
                  }`}>
                    {item.badge}
                  </span>
                )}
                {isActive && (
                  <ChevronRight className="w-4 h-4" />
                )}
              </button>
            );
          })}
        </div>

        {/* Upgrade Card */}
        <div className="mx-1 mb-4 p-4 rounded-2xl bg-gradient-to-br from-[#FFC300] to-[#ffdd57] border border-[#FFC300]/20 relative overflow-hidden cursor-pointer group hover:shadow-lg hover:shadow-[#FFC300]/50 transition-all">
          <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full blur-2xl"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Crown className="w-4 h-4 text-[#023047] animate-pulse" />
              <span className="text-[#023047] text-sm font-bold">Upgrade Now!</span>
            </div>
            <p className="text-[#000000] text-xs leading-relaxed mb-3">
              Unlock premium features and get AI-powered job assistance!
            </p>
            <button 
              onClick={() => setShowUpgradeModal(true)}
              className="w-full py-2 bg-gradient-to-r from-[#023047] to-[#034563] text-[#FFC300] rounded-lg hover:shadow-lg transition-all text-xs font-bold flex items-center justify-center gap-1 group-hover:scale-105"
            >
              View Plans
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </nav>

      {/* Bottom Menu */}
      <div className="p-3 border-t border-[#d3d3d3]/10 relative z-10">
        <button 
          onClick={() => setShowLogoutModal(true)}
          className="w-full flex items-center gap-3 px-4 py-3 text-[#d3d3d3] hover:bg-[#d3d3d3]/5 hover:text-[#f6f6f6] rounded-xl transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>

      {/* Upgrade Plans Modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-4xl w-full shadow-2xl border border-[#d3d3d3]/30 my-8">
            {/* Header */}
            <div className="relative p-6 pb-4 border-b border-[#d3d3d3]/30 bg-gradient-to-r from-[#023047] to-[#034563]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center shadow-lg">
                    <Crown className="w-6 h-6 text-[#023047]" />
                  </div>
                  <div>
                    <h3 className="text-[#f6f6f6] font-bold text-xl">Upgrade Your Account</h3>
                    <p className="text-[#d3d3d3] text-sm">Choose the perfect plan for your career growth</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowUpgradeModal(false)}
                  className="p-2 text-[#d3d3d3] hover:text-[#f6f6f6] hover:bg-white/10 rounded-lg transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Plans */}
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Elite Plan */}
              <div className="bg-gradient-to-br from-[#f6f6f6] to-white rounded-2xl p-6 border-2 border-[#d3d3d3] hover:border-[#FFC300] hover:shadow-xl transition-all relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#FFC300]/10 to-transparent rounded-full blur-2xl"></div>
                
                <div className="relative z-10">
                  {/* Plan Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center">
                        <Shield className="w-5 h-5 text-[#023047]" />
                      </div>
                      <div>
                        <h4 className="text-[#000000] font-bold">Elite Plan</h4>
                        <p className="text-[#6f6f6f] text-xs">Perfect for job seekers</p>
                      </div>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-end gap-2">
                      <span className="text-[#000000] text-4xl font-bold">₹99</span>
                      <span className="text-[#6f6f6f] text-sm mb-2">/ 60 days</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-[#023047]" />
                      </div>
                      <div>
                        <p className="text-[#000000] text-sm font-medium">Verified Badge</p>
                        <p className="text-[#6f6f6f] text-xs">Stand out with verified profile</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-[#023047]" />
                      </div>
                      <div>
                        <p className="text-[#000000] text-sm font-medium">Background Verification</p>
                        <p className="text-[#6f6f6f] text-xs">Complete profile verification</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-[#023047]" />
                      </div>
                      <div>
                        <p className="text-[#000000] text-sm font-medium">Auto Applications</p>
                        <p className="text-[#6f6f6f] text-xs">AI applies to matched jobs</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-[#023047]" />
                      </div>
                      <div>
                        <p className="text-[#000000] text-sm font-medium">Resume Builder</p>
                        <p className="text-[#6f6f6f] text-xs">Professional AI-powered resumes</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-[#023047]" />
                      </div>
                      <div>
                        <p className="text-[#000000] text-sm font-medium">Duration: 60 Days</p>
                        <p className="text-[#6f6f6f] text-xs">2 months of premium access</p>
                      </div>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button 
                    onClick={() => handleChoosePlan('elite')}
                    className="w-full py-3 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#023047] rounded-xl hover:shadow-lg hover:shadow-[#FFC300]/30 transition-all font-bold group-hover:scale-105"
                  >
                    Choose Elite Plan
                  </button>
                </div>
              </div>

              {/* Pro Plan */}
              <div className="bg-gradient-to-br from-[#023047] to-[#034563] rounded-2xl p-6 border-2 border-[#FFC300] hover:shadow-2xl hover:shadow-[#FFC300]/30 transition-all relative overflow-hidden group">
                {/* Popular Badge */}
                <div className="absolute top-4 right-4 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#023047] px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                  POPULAR
                </div>
                
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#FFC300]/20 to-transparent rounded-full blur-2xl"></div>
                
                <div className="relative z-10">
                  {/* Plan Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center shadow-lg">
                        <Crown className="w-5 h-5 text-[#023047]" />
                      </div>
                      <div>
                        <h4 className="text-[#FFC300] font-bold">Pro Plan</h4>
                        <p className="text-[#d3d3d3] text-xs">Best for career growth</p>
                      </div>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-end gap-2">
                      <span className="text-[#f6f6f6] text-4xl font-bold">₹199</span>
                      <span className="text-[#d3d3d3] text-sm mb-2">/ 100 days</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-[#023047]" />
                      </div>
                      <div>
                        <p className="text-[#f6f6f6] text-sm font-medium">Verified Badge</p>
                        <p className="text-[#d3d3d3] text-xs">Premium verified profile</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-[#023047]" />
                      </div>
                      <div>
                        <p className="text-[#f6f6f6] text-sm font-medium">Background Verification</p>
                        <p className="text-[#d3d3d3] text-xs">Complete profile verification</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-[#023047]" />
                      </div>
                      <div>
                        <p className="text-[#f6f6f6] text-sm font-medium">Auto Applications</p>
                        <p className="text-[#d3d3d3] text-xs">AI applies to matched jobs</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-[#023047]" />
                      </div>
                      <div>
                        <p className="text-[#f6f6f6] text-sm font-medium">Resume Builder</p>
                        <p className="text-[#d3d3d3] text-xs">Professional AI-powered resumes</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-[#023047]" />
                      </div>
                      <div>
                        <p className="text-[#f6f6f6] text-sm font-medium">Duration: 100 Days</p>
                        <p className="text-[#d3d3d3] text-xs">3+ months of premium access</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 pt-2 border-t border-[#FFC300]/20">
                      <div className="w-5 h-5 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-[#023047]" />
                      </div>
                      <div>
                        <p className="text-[#FFC300] text-sm font-bold flex items-center gap-1">
                          <Headphones className="w-4 h-4" />
                          Job Assistant
                        </p>
                        <p className="text-[#d3d3d3] text-xs">Personal AI career assistant from platform</p>
                      </div>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button 
                    onClick={() => handleChoosePlan('pro')}
                    className="w-full py-3 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#023047] rounded-xl hover:shadow-lg hover:shadow-[#FFC300]/50 transition-all font-bold group-hover:scale-105"
                  >
                    Choose Pro Plan
                  </button>
                </div>
              </div>
            </div>

            {/* Footer Note */}
            <div className="px-6 pb-6">
              <div className="bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 rounded-xl p-4 border border-[#FFC300]/20">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-[#FFC300] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[#000000] font-medium text-sm mb-1">100% Secure Payment</p>
                    <p className="text-[#6f6f6f] text-xs leading-relaxed">
                      All plans include a 7-day money-back guarantee. Cancel anytime. Your data is protected with enterprise-grade security.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-[#d3d3d3]/30 animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="relative p-6 pb-4 border-b border-[#d3d3d3]/30">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-[#000000] font-semibold">Confirm Logout</h3>
                  <p className="text-[#6f6f6f] text-sm">Are you sure you want to leave?</p>
                </div>
              </div>
              <button
                onClick={() => setShowLogoutModal(false)}
                className="absolute top-4 right-4 p-2 text-[#6f6f6f] hover:text-[#000000] hover:bg-[#f6f6f6] rounded-lg transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6">
              <div className="bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 rounded-xl p-4 border border-[#FFC300]/20 mb-4">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-[#FFC300] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[#000000] font-medium text-sm mb-1">Don't miss out!</p>
                    <p className="text-[#6f6f6f] text-xs leading-relaxed">
                      12 AI-matched jobs are waiting for you. Stay logged in to get instant notifications!
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-[#6f6f6f] text-sm">
                You'll need to enter your phone number and verify OTP again to access your account.
              </p>
            </div>

            {/* Footer */}
            <div className="p-6 pt-0 flex gap-3">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-[#f6f6f6] to-white text-[#000000] border-2 border-[#d3d3d3] rounded-xl hover:border-[#023047] hover:shadow-lg transition-all font-medium"
              >
                Stay Logged In
              </button>
              <button
                onClick={() => {
                  setShowLogoutModal(false);
                  navigateTo('login');
                }}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl hover:shadow-lg hover:shadow-red-500/30 transition-all font-medium"
              >
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Payment Processing Modal */}
      {paymentStatus === 'processing' && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-[101] p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-[#d3d3d3]/30 overflow-hidden">
            {/* Animated Header */}
            <div className="relative p-8 bg-gradient-to-br from-[#023047] via-[#034563] to-[#023047]">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FFC300]/10 to-transparent animate-pulse"></div>
              
              <div className="relative z-10 flex flex-col items-center">
                <div className="relative w-20 h-20 mb-4">
                  {/* Rotating outer ring */}
                  <div className="absolute inset-0 border-4 border-[#FFC300]/20 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-t-[#FFC300] border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
                  
                  {/* Inner icon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-full flex items-center justify-center shadow-lg shadow-[#FFC300]/50">
                      <CreditCard className="w-7 h-7 text-[#023047] animate-pulse" />
                    </div>
                  </div>
                </div>

                <h3 className="text-[#f6f6f6] font-bold text-xl mb-2">Processing Payment</h3>
                <p className="text-[#d3d3d3] text-sm text-center">
                  Please wait while we securely process your payment...
                </p>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 space-y-4">
              {/* Plan Details */}
              <div className="bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 rounded-xl p-4 border border-[#FFC300]/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[#6f6f6f] text-sm">Selected Plan</span>
                  <div className="flex items-center gap-1">
                    {selectedPlan === 'pro' ? (
                      <Crown className="w-4 h-4 text-[#023047]" />
                    ) : (
                      <Shield className="w-4 h-4 text-[#023047]" />
                    )}
                    <span className="text-[#000000] font-bold">
                      {selectedPlan === 'elite' ? 'Elite Plan' : 'Pro Plan'}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#6f6f6f] text-sm">Amount</span>
                  <span className="text-[#000000] font-bold text-xl">
                    ₹{selectedPlan === 'elite' ? '99' : '199'}
                  </span>
                </div>
              </div>

              {/* Processing Steps */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-full flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-[#023047]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[#000000] text-sm font-medium">Verifying payment details</p>
                    <div className="w-full h-1 bg-[#d3d3d3]/30 rounded-full mt-1">
                      <div className="h-full w-full bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-full"></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 border-2 border-[#FFC300] rounded-full flex items-center justify-center flex-shrink-0 animate-pulse">
                    <Loader2 className="w-3 h-3 text-[#FFC300] animate-spin" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[#000000] text-sm font-medium">Processing transaction</p>
                    <div className="w-full h-1 bg-[#d3d3d3]/30 rounded-full mt-1">
                      <div className="h-full w-2/3 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-full animate-pulse"></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 border-2 border-[#d3d3d3]/30 rounded-full flex items-center justify-center flex-shrink-0">
                    <Lock className="w-3 h-3 text-[#6f6f6f]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[#6f6f6f] text-sm">Activating premium features</p>
                  </div>
                </div>
              </div>

              {/* Security Note */}
              <div className="flex items-start gap-2 pt-3 border-t border-[#d3d3d3]/20">
                <Lock className="w-4 h-4 text-[#023047] flex-shrink-0 mt-0.5" />
                <p className="text-[#6f6f6f] text-xs leading-relaxed">
                  Your payment is secured with 256-bit encryption. Do not close this window.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Payment Success Modal */}
      {paymentStatus === 'success' && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-[101] p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-[#d3d3d3]/30 overflow-hidden animate-in zoom-in-95 duration-300">
            {/* Success Header */}
            <div className="relative p-8 bg-gradient-to-br from-green-500 via-green-600 to-green-700 overflow-hidden">
              {/* Animated background elements */}
              <div className="absolute inset-0">
                <div className="absolute top-0 left-1/4 w-32 h-32 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-white/10 rounded-full blur-3xl animate-pulse delay-150"></div>
              </div>

              <div className="relative z-10 flex flex-col items-center">
                {/* Success Icon with Animation */}
                <div className="relative w-24 h-24 mb-4">
                  {/* Outer expanding ring */}
                  <div className="absolute inset-0 bg-white/30 rounded-full animate-ping"></div>
                  
                  {/* Main success circle */}
                  <div className="absolute inset-0 bg-white rounded-full flex items-center justify-center shadow-2xl">
                    <CheckCircle2 className="w-14 h-14 text-green-600 animate-in zoom-in-50 duration-500" />
                  </div>
                </div>

                <h3 className="text-white font-bold text-2xl mb-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  Payment Successful!
                </h3>
                <p className="text-white/90 text-sm text-center animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
                  Welcome to your premium experience
                </p>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 space-y-4">
              {/* Plan Activated */}
              <div className="bg-gradient-to-br from-[#FFC300]/20 via-[#ffdd57]/10 to-transparent rounded-xl p-5 border-2 border-[#FFC300] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#FFC300]/20 rounded-full blur-2xl"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-3">
                    {selectedPlan === 'pro' ? (
                      <div className="w-12 h-12 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center shadow-lg">
                        <Crown className="w-6 h-6 text-[#023047]" />
                      </div>
                    ) : (
                      <div className="w-12 h-12 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center shadow-lg">
                        <Shield className="w-6 h-6 text-[#023047]" />
                      </div>
                    )}
                    <div>
                      <h4 className="text-[#000000] font-bold">
                        {selectedPlan === 'elite' ? 'Elite Plan' : 'Pro Plan'} Activated!
                      </h4>
                      <p className="text-[#6f6f6f] text-sm">
                        Valid for {selectedPlan === 'elite' ? '60' : '100'} days
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#FFC300]/30">
                    <span className="text-[#6f6f6f] text-sm">Amount Paid</span>
                    <span className="text-[#000000] font-bold text-xl">
                      ₹{selectedPlan === 'elite' ? '99' : '199'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Activated Features */}
              <div className="space-y-2">
                <p className="text-[#000000] font-medium text-sm mb-3">🎉 Premium Features Unlocked:</p>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-[#000000]">Verified Badge activated</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-[#000000]">Background Verification enabled</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-[#000000]">Auto Applications ready</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-[#000000]">Resume Builder unlocked</span>
                  </div>
                  {selectedPlan === 'pro' && (
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                      <span className="text-[#000000] font-bold">Job Assistant activated 🤖</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Transaction Info */}
              <div className="bg-[#f6f6f6] rounded-xl p-4 space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#6f6f6f]">Transaction ID</span>
                  <span className="text-[#000000] font-mono font-medium">TXN{Math.random().toString(36).substring(2, 10).toUpperCase()}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#6f6f6f]">Date & Time</span>
                  <span className="text-[#000000]">{new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#6f6f6f]">Payment Method</span>
                  <span className="text-[#000000]">UPI / Card</span>
                </div>
              </div>

              {/* Success Message */}
              <div className="bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 rounded-xl p-4 border border-[#FFC300]/20">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-[#FFC300] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[#000000] font-medium text-sm mb-1">You're all set!</p>
                    <p className="text-[#6f6f6f] text-xs leading-relaxed">
                      Start exploring your premium features now. A confirmation email has been sent to your registered email address.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={handleClosePaymentSuccess}
                className="w-full py-3 bg-gradient-to-r from-[#023047] to-[#034563] text-[#FFC300] rounded-xl hover:shadow-lg hover:shadow-[#023047]/30 transition-all font-bold"
              >
                Continue to Dashboard
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}