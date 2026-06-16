import { useState, useRef, useEffect } from 'react';
import { Briefcase, Shield, Sparkles } from 'lucide-react';

interface OTPVerificationProps {
  onVerified: () => void;
}

export function OTPVerification({ onVerified }: OTPVerificationProps) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [timer, setTimer] = useState(60);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onVerified();
  };

  const handleResend = () => {
    setTimer(60);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#023047] via-[#023047] to-[#034563] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-[#FFC300] rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob"></div>
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-[#FFC300] rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob animation-delay-2000"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center shadow-lg shadow-[#FFC300]/20 transform hover:scale-105 transition-transform">
              <Briefcase className="w-8 h-8 text-[#023047]" />
            </div>
            <div className="relative">
              <h1 className="text-[#f6f6f6] text-3xl">JobPortal</h1>
              <div className="absolute -top-1 -right-8">
                <Sparkles className="w-5 h-5 text-[#FFC300] animate-pulse" />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-white/20">
          <div className="flex flex-col items-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-[#023047] to-[#034563] rounded-2xl flex items-center justify-center mb-4 shadow-lg animate-pulse">
              <Shield className="w-10 h-10 text-[#FFC300]" />
            </div>
            <h2 className="text-[#000000] mb-2 text-center bg-gradient-to-r from-[#023047] to-[#034563] bg-clip-text text-transparent">OTP Verification</h2>
            <p className="text-[#6f6f6f] text-center text-sm">
              Enter the 6-digit code sent to your email
            </p>
            <div className="mt-2 px-4 py-2 bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 rounded-lg border border-[#FFC300]/20">
              <p className="text-[#000000]">user@example.com</p>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex gap-2 justify-center">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="w-12 h-14 text-center bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] text-xl transition-all transform focus:scale-105"
                />
              ))}
            </div>

            <div className="text-center">
              {timer > 0 ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-2 h-2 bg-[#FFC300] rounded-full animate-pulse"></div>
                  <p className="text-[#6f6f6f] text-sm">
                    Resend code in <span className="text-[#023047] font-medium">{timer}s</span>
                  </p>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleResend}
                  className="text-[#023047] hover:text-[#FFC300] text-sm font-medium transition-colors"
                >
                  Resend Code
                </button>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] rounded-xl hover:shadow-lg hover:shadow-[#FFC300]/30 transition-all transform hover:scale-[1.02] active:scale-[0.98] relative overflow-hidden group"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Verify & Continue
                <Sparkles className="w-4 h-4 group-hover:animate-spin" />
              </span>
            </button>
          </form>

          <div className="mt-6 text-center p-4 bg-gradient-to-r from-[#023047]/5 to-[#034563]/5 rounded-xl border border-[#023047]/10">
            <p className="text-[#6f6f6f] text-sm flex items-center justify-center gap-2">
              <Shield className="w-4 h-4 text-[#FFC300]" />
              Secured with AI-powered authentication
            </p>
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
      `}</style>
    </div>
  );
}