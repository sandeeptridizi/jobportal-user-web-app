import { useState, useEffect } from 'react';
import { Briefcase, Phone, Lock, Sparkles, ArrowRight, Shield } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
  onSignUpClick: () => void;
}

export function Login({ onLogin, onSignUpClick }: LoginProps) {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [timer, setTimer] = useState(0);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            setCanResend(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleSendOtp = () => {
    if (phone.length >= 10) {
      setOtpSent(true);
      setTimer(60);
      setCanResend(false);
      // Simulate OTP sending
      console.log('OTP sent to:', phone);
    }
  };

  const handleResendOtp = () => {
    setTimer(60);
    setCanResend(false);
    console.log('OTP resent to:', phone);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpSent && otp.length === 6) {
      onLogin();
    } else if (!otpSent) {
      handleSendOtp();
    }
  };

  return (
    <div className="min-h-screen bg-[#000000] flex relative overflow-hidden">
      {/* Left Side - Hero Section */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#023047] via-[#023047]/90 to-[#000000] z-10"></div>
        
        {/* Animated Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-96 h-96 bg-[#FFC300] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-40 right-20 w-96 h-96 bg-[#FFC300] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-20 left-40 w-96 h-96 bg-[#FFC300] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        {/* Content */}
        <div className="relative z-20 flex flex-col justify-center px-16 w-full">
          <div className="mb-8">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-[#FFC300] via-[#ffdd57] to-[#FFC300] rounded-2xl flex items-center justify-center shadow-2xl shadow-[#FFC300]/50">
                <Briefcase className="w-9 h-9 text-[#000000]" />
              </div>
              <div>
                <h1 className="text-[#f6f6f6] text-4xl tracking-tight">JobPortal</h1>
                <div className="flex items-center gap-1 mt-1">
                  <Sparkles className="w-3 h-3 text-[#FFC300]" />
                  <span className="text-[#FFC300] text-xs tracking-wider uppercase">AI Powered</span>
                </div>
              </div>
            </div>
          </div>
          
          <h2 className="text-5xl text-[#f6f6f6] mb-6 leading-tight">
            Your Dream Job<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFC300] via-[#ffdd57] to-[#FFC300]">
              Awaits You
            </span>
          </h2>
          
          <p className="text-[#d3d3d3] text-lg mb-8 leading-relaxed max-w-md">
            Join thousands of professionals finding their perfect career match with our AI-powered job matching platform.
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#FFC300]/20 rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-[#FFC300]" />
              </div>
              <span className="text-[#d3d3d3]">AI-Powered Job Matching</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#FFC300]/20 rounded-lg flex items-center justify-center">
                <Shield className="w-4 h-4 text-[#FFC300]" />
              </div>
              <span className="text-[#d3d3d3]">Verified Companies Only</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-8 relative bg-[#f6f6f6]">
        {/* Mobile Logo */}
        <div className="lg:hidden absolute top-8 left-8">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-[#000000]" />
            </div>
            <span className="text-[#000000] text-xl font-semibold">JobPortal</span>
          </div>
        </div>

        <div className="w-full max-w-md mt-20 lg:mt-0">
          <div className="mb-10">
            <h2 className="text-4xl text-[#000000] mb-3">Welcome Back</h2>
            <p className="text-[#6f6f6f] text-lg">Sign in to continue your job search</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[#000000] mb-2 text-sm font-medium">Phone Number</label>
              <div className="relative group">
                <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#6f6f6f] group-focus-within:text-[#023047] transition-colors" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className="w-full pl-12 pr-4 py-4 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#023047] text-[#000000] transition-all placeholder:text-[#6f6f6f]/50"
                  disabled={otpSent}
                />
              </div>
            </div>

            {otpSent && (
              <div>
                <label className="block text-[#000000] mb-2 text-sm font-medium">Enter OTP</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#6f6f6f] group-focus-within:text-[#023047] transition-colors" />
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="Enter 6-digit OTP"
                    className="w-full pl-12 pr-4 py-4 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#023047] text-[#000000] transition-all placeholder:text-[#6f6f6f]/50"
                  />
                </div>
                <div className="mt-2 text-sm text-center">
                  {timer > 0 ? (
                    <p className="text-[#6f6f6f]">
                      Resend OTP in <span className="text-[#023047] font-medium">{timer}s</span>
                    </p>
                  ) : canResend ? (
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      className="text-[#023047] hover:text-[#FFC300] font-medium transition-colors"
                    >
                      Resend OTP
                    </button>
                  ) : null}
                </div>
              </div>
            )}

            {otpSent && (
              <button
                type="button"
                onClick={() => {
                  setOtpSent(false);
                  setOtp('');
                  setTimer(0);
                  setCanResend(false);
                }}
                className="text-[#023047] hover:text-[#FFC300] transition-colors text-sm font-medium"
              >
                Change Phone Number
              </button>
            )}

            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-[#023047] via-[#023047] to-[#034563] text-[#f6f6f6] rounded-xl hover:shadow-2xl hover:shadow-[#023047]/20 transition-all transform hover:scale-[1.02] active:scale-[0.98] font-medium text-lg flex items-center justify-center gap-2 group relative overflow-hidden"
            >
              <span className="relative z-10">{otpSent ? 'Verify & Sign In' : 'Send OTP'}</span>
              <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 text-[#000000] font-medium z-20 transition-opacity">
                {otpSent ? 'Verify & Sign In' : 'Send OTP'} <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-[#6f6f6f]">
              Don't have an account?{' '}
              <button
                onClick={onSignUpClick}
                className="text-[#023047] hover:text-[#FFC300] transition-colors font-semibold"
              >
                Create Account
              </button>
            </p>
          </div>

          <div className="mt-10 pt-8 border-t border-[#d3d3d3]">
            <div className="flex items-center justify-center gap-2 text-[#6f6f6f] text-sm">
              <Sparkles className="w-4 h-4 text-[#FFC300]" />
              <span>Trusted by 50,000+ job seekers worldwide</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}