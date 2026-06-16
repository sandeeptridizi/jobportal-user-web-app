import { useState } from 'react';
import { Briefcase, Mail, Lock, User, Phone, Sparkles, ArrowRight, CheckCircle } from 'lucide-react';

interface SignUpProps {
  onSignUp: () => void;
  onBackToLogin: () => void;
}

export function SignUp({ onSignUp, onBackToLogin }: SignUpProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSignUp();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const benefits = [
    'AI-Powered Job Recommendations',
    'One-Click Applications',
    'Interview Preparation Tools',
    'Salary Insights & Analytics'
  ];

  return (
    <div className="min-h-screen bg-[#000000] flex relative overflow-hidden">
      {/* Left Side - Hero Section */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-[#023047] via-[#023047]/90 to-[#000000] z-10"></div>
        
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-96 h-96 bg-[#FFC300] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-40 right-20 w-96 h-96 bg-[#FFC300] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        </div>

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
            Start Your<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFC300] via-[#ffdd57] to-[#FFC300]">
              Career Journey
            </span>
          </h2>
          
          <p className="text-[#d3d3d3] text-lg mb-8 leading-relaxed max-w-md">
            Join our community and unlock personalized job recommendations powered by advanced AI.
          </p>

          <div className="space-y-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#FFC300]/20 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-[#FFC300]" />
                </div>
                <span className="text-[#d3d3d3]">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side - Sign Up Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-8 relative bg-[#f6f6f6]">
        <div className="lg:hidden absolute top-8 left-8">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-[#000000]" />
            </div>
            <span className="text-[#000000] text-xl font-semibold">JobPortal</span>
          </div>
        </div>

        <div className="w-full max-w-md mt-20 lg:mt-0">
          <div className="mb-8">
            <h2 className="text-4xl text-[#000000] mb-3">Create Account</h2>
            <p className="text-[#6f6f6f] text-lg">Join thousands of professionals today</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[#000000] mb-2 text-sm font-medium">Full Name</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#6f6f6f] group-focus-within:text-[#023047] transition-colors" />
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full pl-12 pr-4 py-3.5 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#023047] text-[#000000] transition-all placeholder:text-[#6f6f6f]/50"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#000000] mb-2 text-sm font-medium">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#6f6f6f] group-focus-within:text-[#023047] transition-colors" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john.doe@example.com"
                  className="w-full pl-12 pr-4 py-3.5 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#023047] text-[#000000] transition-all placeholder:text-[#6f6f6f]/50"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#000000] mb-2 text-sm font-medium">Phone Number</label>
              <div className="relative group">
                <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#6f6f6f] group-focus-within:text-[#023047] transition-colors" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 000-0000"
                  className="w-full pl-12 pr-4 py-3.5 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#023047] text-[#000000] transition-all placeholder:text-[#6f6f6f]/50"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#000000] mb-2 text-sm font-medium">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#6f6f6f] group-focus-within:text-[#023047] transition-colors" />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a strong password"
                  className="w-full pl-12 pr-4 py-3.5 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#023047] text-[#000000] transition-all placeholder:text-[#6f6f6f]/50"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <input type="checkbox" className="w-5 h-5 accent-[#FFC300] rounded" />
              <label className="text-sm text-[#6f6f6f]">
                I agree to the <span className="text-[#023047] font-medium">Terms & Conditions</span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-[#023047] via-[#023047] to-[#034563] text-[#f6f6f6] rounded-xl hover:shadow-2xl hover:shadow-[#023047]/20 transition-all transform hover:scale-[1.02] active:scale-[0.98] font-medium text-lg flex items-center justify-center gap-2 group relative overflow-hidden"
            >
              <span className="relative z-10">Create Account</span>
              <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 text-[#000000] font-medium z-20 transition-opacity">
                Create Account <ArrowRight className="w-5 h-5 ml-2" />
              </span>
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-[#6f6f6f]">
              Already have an account?{' '}
              <button
                onClick={onBackToLogin}
                className="text-[#023047] hover:text-[#FFC300] transition-colors font-semibold"
              >
                Sign In
              </button>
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