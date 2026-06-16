import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Screen } from '../App';
import { 
  ArrowLeft, 
  User,
  Mail,
  Phone,
  Building2,
  Send,
  Paperclip,
  Sparkles,
  MessageSquare,
  Clock,
  CheckCircle2,
  Briefcase
} from 'lucide-react';
import { useState } from 'react';

interface ContactRecruiterProps {
  navigateTo: (screen: Screen) => void;
}

export function ContactRecruiter({ navigateTo }: ContactRecruiterProps) {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('');

  const recruiterInfo = {
    name: 'Sarah Johnson',
    title: 'Senior Talent Acquisition Manager',
    company: 'TechCorp Inc.',
    email: 'sarah.johnson@techcorp.com',
    phone: '+1 (555) 123-4567',
    position: 'Senior Frontend Developer',
    responseTime: '24 hours'
  };

  const subjectOptions = [
    'Application Status Inquiry',
    'Interview Schedule Request',
    'Additional Information',
    'Salary Discussion',
    'Job Requirements Clarification',
    'Other'
  ];

  const messageTemplates = {
    status: `Dear ${recruiterInfo.name},

I hope this message finds you well. I recently applied for the ${recruiterInfo.position} position at ${recruiterInfo.company} and I wanted to follow up on the status of my application.

I am very excited about this opportunity and would appreciate any updates you can provide regarding the next steps in the hiring process.

Thank you for your time and consideration.

Best regards`,
    
    interview: `Dear ${recruiterInfo.name},

Thank you for considering my application for the ${recruiterInfo.position} position. I am writing to inquire about the possibility of scheduling an interview at your earliest convenience.

I am very interested in this opportunity and would welcome the chance to discuss how my skills and experience align with your team's needs.

Please let me know your available times, and I will do my best to accommodate.

Best regards`,
    
    information: `Dear ${recruiterInfo.name},

I am writing regarding my application for the ${recruiterInfo.position} position at ${recruiterInfo.company}. I would like to provide some additional information that I believe strengthens my candidacy.

[Please add your additional information here]

Thank you for your consideration.

Best regards`,
  };

  const handleTemplateSelect = (template: string) => {
    setSelectedTemplate(template);
    if (template === 'status') {
      setSubject('Application Status Inquiry');
      setMessage(messageTemplates.status);
    } else if (template === 'interview') {
      setSubject('Interview Schedule Request');
      setMessage(messageTemplates.interview);
    } else if (template === 'information') {
      setSubject('Additional Information');
      setMessage(messageTemplates.information);
    }
  };

  const handleSend = () => {
    // Handle send message logic
    alert('Message sent successfully!');
    navigateTo('application-details');
  };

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

          <div className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <MessageSquare className="w-8 h-8 text-[#FFC300]" />
              <h1 className="text-[#000000] text-2xl sm:text-3xl lg:text-4xl">Contact Recruiter</h1>
              <Sparkles className="w-6 h-6 text-[#FFC300] animate-pulse" />
            </div>
            <p className="text-[#6f6f6f]">Send a message directly to the recruiter handling your application</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Recruiter Info Card */}
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
                <div className="flex items-center gap-2 mb-4">
                  <User className="w-5 h-5 text-[#FFC300]" />
                  <h2 className="text-[#000000] text-xl">Recruiter Information</h2>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#023047] to-[#034563] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <User className="w-8 h-8 text-[#FFC300]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[#000000] font-medium mb-1">{recruiterInfo.name}</h3>
                    <p className="text-[#6f6f6f] text-sm mb-3">{recruiterInfo.title}</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-[#6f6f6f]">
                        <Building2 className="w-4 h-4 text-[#023047]" />
                        <span>{recruiterInfo.company}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[#6f6f6f]">
                        <Mail className="w-4 h-4 text-[#023047]" />
                        <a href={`mailto:${recruiterInfo.email}`} className="hover:text-[#FFC300] transition-colors">
                          {recruiterInfo.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 text-[#6f6f6f]">
                        <Phone className="w-4 h-4 text-[#023047]" />
                        <a href={`tel:${recruiterInfo.phone}`} className="hover:text-[#FFC300] transition-colors">
                          {recruiterInfo.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 text-[#6f6f6f]">
                        <Briefcase className="w-4 h-4 text-[#023047]" />
                        <span>Regarding: {recruiterInfo.position}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-gradient-to-r from-[#FFC300]/20 to-[#ffdd57]/20 px-3 py-2 rounded-lg border border-[#FFC300]/30">
                    <Clock className="w-4 h-4 text-[#023047]" />
                    <div>
                      <p className="text-[10px] text-[#6f6f6f]">Response Time</p>
                      <p className="text-xs text-[#023047] font-medium">{recruiterInfo.responseTime}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Message Form */}
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
                <div className="flex items-center gap-2 mb-6">
                  <MessageSquare className="w-5 h-5 text-[#FFC300]" />
                  <h2 className="text-[#000000] text-xl">Compose Message</h2>
                </div>

                <div className="space-y-6">
                  {/* Subject */}
                  <div>
                    <label className="block text-[#000000] font-medium mb-2">
                      Subject
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-4 py-3 bg-[#f6f6f6] border-2 border-[#d3d3d3] rounded-xl focus:border-[#FFC300] focus:outline-none transition-all"
                    >
                      <option value="">Select a subject...</option>
                      {subjectOptions.map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-[#000000] font-medium mb-2">
                      Message
                    </label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={12}
                      placeholder="Type your message here..."
                      className="w-full px-4 py-3 bg-[#f6f6f6] border-2 border-[#d3d3d3] rounded-xl focus:border-[#FFC300] focus:outline-none transition-all resize-none"
                    />
                    <p className="text-[#6f6f6f] text-sm mt-2">
                      {message.length} characters
                    </p>
                  </div>

                  {/* Attachments */}
                  <div>
                    <label className="block text-[#000000] font-medium mb-2">
                      Attachments
                    </label>
                    <div className="border-2 border-dashed border-[#d3d3d3] rounded-xl p-6 text-center hover:border-[#FFC300] transition-all cursor-pointer">
                      <Paperclip className="w-8 h-8 text-[#6f6f6f] mx-auto mb-2" />
                      <p className="text-[#6f6f6f] text-sm mb-1">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-[#6f6f6f] text-xs">
                        PDF, DOC, DOCX (Max 10MB)
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <button
                      onClick={handleSend}
                      disabled={!subject || !message}
                      className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] px-6 py-3 rounded-xl hover:shadow-lg hover:shadow-[#FFC300]/30 transition-all transform hover:scale-105 font-medium disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      <Send className="w-5 h-5" />
                      Send Message
                    </button>
                    <button
                      onClick={() => navigateTo('application-details')}
                      className="flex-1 px-6 py-3 text-[#6f6f6f] border-2 border-[#d3d3d3] rounded-xl hover:border-[#023047] hover:text-[#023047] transition-all font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Message Templates */}
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-[#FFC300]" />
                  <h3 className="text-[#000000] font-medium">Quick Templates</h3>
                </div>
                <p className="text-[#6f6f6f] text-sm mb-4">
                  Use AI-powered templates to get started quickly
                </p>
                <div className="space-y-3">
                  <button
                    onClick={() => handleTemplateSelect('status')}
                    className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all ${
                      selectedTemplate === 'status'
                        ? 'border-[#FFC300] bg-[#FFC300]/10'
                        : 'border-[#d3d3d3] hover:border-[#FFC300]'
                    }`}
                  >
                    <p className="text-[#000000] font-medium text-sm mb-1">
                      Application Status
                    </p>
                    <p className="text-[#6f6f6f] text-xs">
                      Inquire about your application progress
                    </p>
                  </button>
                  <button
                    onClick={() => handleTemplateSelect('interview')}
                    className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all ${
                      selectedTemplate === 'interview'
                        ? 'border-[#FFC300] bg-[#FFC300]/10'
                        : 'border-[#d3d3d3] hover:border-[#FFC300]'
                    }`}
                  >
                    <p className="text-[#000000] font-medium text-sm mb-1">
                      Interview Request
                    </p>
                    <p className="text-[#6f6f6f] text-xs">
                      Request to schedule an interview
                    </p>
                  </button>
                  <button
                    onClick={() => handleTemplateSelect('information')}
                    className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all ${
                      selectedTemplate === 'information'
                        ? 'border-[#FFC300] bg-[#FFC300]/10'
                        : 'border-[#d3d3d3] hover:border-[#FFC300]'
                    }`}
                  >
                    <p className="text-[#000000] font-medium text-sm mb-1">
                      Additional Info
                    </p>
                    <p className="text-[#6f6f6f] text-xs">
                      Share more details about your application
                    </p>
                  </button>
                </div>
              </div>

              {/* Tips */}
              <div className="bg-gradient-to-br from-[#023047] to-[#034563] rounded-2xl p-6 shadow-xl">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle2 className="w-5 h-5 text-[#FFC300]" />
                  <h3 className="text-[#f6f6f6] font-medium">Messaging Tips</h3>
                </div>
                <ul className="space-y-3 text-sm text-[#f6f6f6]/80">
                  <li className="flex items-start gap-2">
                    <span className="text-[#FFC300] mt-1">•</span>
                    <span>Be professional and courteous</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#FFC300] mt-1">•</span>
                    <span>Keep your message concise and clear</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#FFC300] mt-1">•</span>
                    <span>Include specific details about your application</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#FFC300] mt-1">•</span>
                    <span>Proofread before sending</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#FFC300] mt-1">•</span>
                    <span>Allow 24-48 hours for response</span>
                  </li>
                </ul>
              </div>

              {/* Contact History */}
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-[#FFC300]" />
                  <h3 className="text-[#000000] font-medium">Recent Activity</h3>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3 p-3 bg-[#f6f6f6] rounded-xl">
                    <div className="w-2 h-2 bg-[#FFC300] rounded-full mt-1.5"></div>
                    <div>
                      <p className="text-[#000000] font-medium mb-1">Application Submitted</p>
                      <p className="text-[#6f6f6f] text-xs">Nov 28, 2024</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-[#f6f6f6] rounded-xl">
                    <div className="w-2 h-2 bg-[#023047] rounded-full mt-1.5"></div>
                    <div>
                      <p className="text-[#000000] font-medium mb-1">Application Under Review</p>
                      <p className="text-[#6f6f6f] text-xs">Nov 29, 2024</p>
                    </div>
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