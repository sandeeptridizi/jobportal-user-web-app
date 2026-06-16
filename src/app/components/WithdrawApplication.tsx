import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Screen } from '../App';
import { 
  ArrowLeft, 
  AlertTriangle,
  XCircle,
  Info,
  CheckCircle2,
  AlertCircle,
  Sparkles
} from 'lucide-react';
import { useState } from 'react';

interface WithdrawApplicationProps {
  navigateTo: (screen: Screen) => void;
}

export function WithdrawApplication({ navigateTo }: WithdrawApplicationProps) {
  const [reason, setReason] = useState('');
  const [feedback, setFeedback] = useState('');
  const [confirmText, setConfirmText] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);

  const applicationInfo = {
    company: 'TechCorp Inc.',
    position: 'Senior Frontend Developer',
    appliedDate: '2024-11-28',
    status: 'Under Review'
  };

  const withdrawalReasons = [
    'Accepted another offer',
    'No longer interested in the position',
    'Salary expectations not met',
    'Location concerns',
    'Company culture concerns',
    'Personal reasons',
    'Found better opportunity',
    'Other'
  ];

  const handleWithdraw = () => {
    if (confirmText.toLowerCase() === 'withdraw') {
      setShowConfirmation(true);
      // Simulate withdrawal process
      setTimeout(() => {
        navigateTo('applied-jobs');
      }, 2000);
    }
  };

  if (showConfirmation) {
    return (
      <div className="flex min-h-screen bg-gradient-to-br from-[#f6f6f6] to-[#ffffff]">
        <Sidebar currentScreen="applied-jobs" navigateTo={navigateTo} />
        
        <main className="flex-1 overflow-x-hidden">
          <TopBar navigateTo={navigateTo} />
          
          <div className="pt-20 px-4 sm:px-6 lg:px-8 pb-8">
            <div className="max-w-2xl mx-auto mt-20">
              <div className="bg-white rounded-2xl p-8 shadow-xl border border-[#d3d3d3]/30 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                  <CheckCircle2 className="w-10 h-10 text-[#000000]" />
                </div>
                <h2 className="text-[#000000] text-2xl mb-3">Application Withdrawn Successfully</h2>
                <p className="text-[#6f6f6f] mb-6">
                  Your application for {applicationInfo.position} at {applicationInfo.company} has been withdrawn.
                </p>
                <div className="bg-gradient-to-r from-[#023047]/10 to-[#034563]/10 rounded-xl p-4 mb-6">
                  <p className="text-[#023047] text-sm">
                    You will receive a confirmation email shortly. The company has been notified of your withdrawal.
                  </p>
                </div>
                <button
                  onClick={() => navigateTo('applied-jobs')}
                  className="bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] px-8 py-3 rounded-xl hover:shadow-lg hover:shadow-[#FFC300]/30 transition-all transform hover:scale-105 font-medium"
                >
                  Back to Applications
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f6f6f6] to-[#ffffff]">
      <Sidebar currentScreen="applied-jobs" navigateTo={navigateTo} />
      
      <main className="flex-1 overflow-x-hidden">
        <TopBar navigateTo={navigateTo} />
        
        <div className="pt-20 px-4 sm:px-6 lg:px-8 pb-8">
          {/* Back Button */}
          <button
            onClick={() => navigateTo('application-details')}
            className="flex items-center gap-2 text-[#023047] hover:text-[#FFC300] transition-all mb-6 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Application Details</span>
          </button>

          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-8 h-8 text-[#FFC300]" />
                <h1 className="text-[#000000] text-2xl sm:text-3xl lg:text-4xl">Withdraw Application</h1>
              </div>
              <p className="text-[#6f6f6f]">Are you sure you want to withdraw your application?</p>
            </div>

            <div className="space-y-6">
              {/* Warning Card */}
              <div className="bg-gradient-to-r from-[#FFC300]/20 to-[#ffdd57]/20 rounded-2xl p-6 border-2 border-[#FFC300]/50 shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center flex-shrink-0">
                    <AlertCircle className="w-6 h-6 text-[#000000]" />
                  </div>
                  <div>
                    <h3 className="text-[#000000] font-medium mb-2">Important Notice</h3>
                    <ul className="space-y-2 text-sm text-[#6f6f6f]">
                      <li className="flex items-start gap-2">
                        <span className="text-[#FFC300] mt-1">•</span>
                        <span>This action cannot be undone once confirmed</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#FFC300] mt-1">•</span>
                        <span>The company will be notified of your withdrawal</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#FFC300] mt-1">•</span>
                        <span>You can reapply for this position in the future if it remains open</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#FFC300] mt-1">•</span>
                        <span>Any scheduled interviews will be automatically cancelled</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Application Info */}
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
                <h3 className="text-[#000000] font-medium mb-4">Application Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between py-2 border-b border-[#d3d3d3]/30">
                    <span className="text-[#6f6f6f]">Position</span>
                    <span className="text-[#000000] font-medium">{applicationInfo.position}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#d3d3d3]/30">
                    <span className="text-[#6f6f6f]">Company</span>
                    <span className="text-[#000000] font-medium">{applicationInfo.company}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#d3d3d3]/30">
                    <span className="text-[#6f6f6f]">Applied Date</span>
                    <span className="text-[#000000] font-medium">
                      {new Date(applicationInfo.appliedDate).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-[#6f6f6f]">Current Status</span>
                    <span className="text-[#000000] font-medium">{applicationInfo.status}</span>
                  </div>
                </div>
              </div>

              {/* Withdrawal Form */}
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
                <div className="flex items-center gap-2 mb-6">
                  <Info className="w-5 h-5 text-[#FFC300]" />
                  <h3 className="text-[#000000] font-medium">Withdrawal Details</h3>
                </div>

                <div className="space-y-6">
                  {/* Reason */}
                  <div>
                    <label className="block text-[#000000] font-medium mb-2">
                      Reason for Withdrawal <span className="text-[#FFC300]">*</span>
                    </label>
                    <select
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      className="w-full px-4 py-3 bg-[#f6f6f6] border-2 border-[#d3d3d3] rounded-xl focus:border-[#FFC300] focus:outline-none transition-all"
                    >
                      <option value="">Select a reason...</option>
                      {withdrawalReasons.map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                  </div>

                  {/* Feedback */}
                  <div>
                    <label className="block text-[#000000] font-medium mb-2">
                      Additional Feedback (Optional)
                    </label>
                    <textarea
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      rows={4}
                      placeholder="Share your thoughts to help us improve (optional)..."
                      className="w-full px-4 py-3 bg-[#f6f6f6] border-2 border-[#d3d3d3] rounded-xl focus:border-[#FFC300] focus:outline-none transition-all resize-none"
                    />
                    <p className="text-[#6f6f6f] text-sm mt-2">
                      Your feedback is valuable and will help improve the application experience
                    </p>
                  </div>

                  {/* Confirmation Text */}
                  <div>
                    <label className="block text-[#000000] font-medium mb-2">
                      Type "WITHDRAW" to confirm <span className="text-[#FFC300]">*</span>
                    </label>
                    <input
                      type="text"
                      value={confirmText}
                      onChange={(e) => setConfirmText(e.target.value)}
                      placeholder="Type WITHDRAW to confirm"
                      className="w-full px-4 py-3 bg-[#f6f6f6] border-2 border-[#d3d3d3] rounded-xl focus:border-[#FFC300] focus:outline-none transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* What Happens Next */}
              <div className="bg-gradient-to-br from-[#023047] to-[#034563] rounded-2xl p-6 shadow-xl">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-[#FFC300]" />
                  <h3 className="text-[#f6f6f6] font-medium">What Happens Next?</h3>
                </div>
                <div className="space-y-3 text-sm text-[#f6f6f6]/80">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#FFC300] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[#f6f6f6] font-medium mb-1">Immediate Withdrawal</p>
                      <p>Your application will be withdrawn immediately from the system</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#FFC300] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[#f6f6f6] font-medium mb-1">Company Notification</p>
                      <p>The recruiting team will be notified of your decision</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#FFC300] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[#f6f6f6] font-medium mb-1">Confirmation Email</p>
                      <p>You will receive an email confirming the withdrawal</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#FFC300] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[#f6f6f6] font-medium mb-1">Profile Remains Active</p>
                      <p>Your profile and other applications remain unaffected</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  onClick={handleWithdraw}
                  disabled={!reason || confirmText.toLowerCase() !== 'withdraw'}
                  className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-[#6f6f6f] to-[#000000] text-[#f6f6f6] px-6 py-4 rounded-xl hover:shadow-lg hover:shadow-[#000000]/30 transition-all transform hover:scale-105 font-medium disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  <XCircle className="w-5 h-5" />
                  Confirm Withdrawal
                </button>
                <button
                  onClick={() => navigateTo('application-details')}
                  className="flex-1 px-6 py-4 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] border-2 border-[#FFC300] rounded-xl hover:shadow-lg hover:shadow-[#FFC300]/30 transition-all transform hover:scale-105 font-medium"
                >
                  Keep Application
                </button>
              </div>

              {/* Help Text */}
              <div className="text-center">
                <p className="text-[#6f6f6f] text-sm">
                  Changed your mind? You can always come back and reapply if the position is still open.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
