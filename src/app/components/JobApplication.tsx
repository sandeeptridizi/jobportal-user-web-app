import { Sidebar } from './Sidebar';
import { Screen } from '../App';
import { ArrowLeft, User, Mail, Phone, MapPin, Upload, FileText, CheckCircle, Sparkles, Briefcase, X, PartyPopper } from 'lucide-react';
import { useState } from 'react';

interface JobApplicationProps {
  navigateTo: (screen: Screen) => void;
}

export function JobApplication({ navigateTo }: JobApplicationProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [formData, setFormData] = useState({
    // Step 1: Personal Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    portfolio: '',
    
    // Step 2: Resume
    resumeFile: null as File | null,
    
    // Step 3: Cover Letter
    coverLetter: '',
    
    // Step 4: Additional Questions
    experience: '',
    availability: '',
    salary: '',
    referral: ''
  });

  const totalSteps = 5;

  const handleInputChange = (field: string, value: string | File) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    setShowSuccessModal(true);
  };

  const handleModalClose = () => {
    setShowSuccessModal(false);
    navigateTo('applied-jobs');
  };

  const steps = [
    { number: 1, title: 'Personal Info', icon: User },
    { number: 2, title: 'Resume', icon: Upload },
    { number: 3, title: 'Cover Letter', icon: FileText },
    { number: 4, title: 'Questions', icon: Briefcase },
    { number: 5, title: 'Review', icon: CheckCircle }
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f6f6f6] to-[#ffffff]">
      <Sidebar currentScreen="job-listings" navigateTo={navigateTo} />
      
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        {/* Back Button */}
        <button 
          onClick={() => navigateTo('job-view')}
          className="flex items-center gap-2 text-[#6f6f6f] hover:text-[#023047] mb-6 transition-all group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Job Details</span>
        </button>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <h1 className="text-[#000000] text-2xl sm:text-3xl lg:text-4xl">Job Application</h1>
            <Sparkles className="w-6 h-6 text-[#FFC300] animate-pulse" />
          </div>
          <p className="text-[#6f6f6f]">Senior Frontend Developer at TechCorp Inc.</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8 bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = currentStep === step.number;
              const isCompleted = currentStep > step.number;
              
              return (
                <div key={step.number} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                      isCompleted 
                        ? 'bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#023047]' 
                        : isActive 
                        ? 'bg-gradient-to-r from-[#023047] to-[#034563] text-[#FFC300]' 
                        : 'bg-[#d3d3d3]/30 text-[#6f6f6f]'
                    }`}>
                      {isCompleted ? <CheckCircle className="w-6 h-6" /> : <Icon className="w-6 h-6" />}
                    </div>
                    <span className={`text-xs mt-2 text-center hidden sm:block ${
                      isActive ? 'text-[#023047] font-medium' : 'text-[#6f6f6f]'
                    }`}>
                      {step.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`h-0.5 flex-1 mx-2 ${
                      isCompleted ? 'bg-gradient-to-r from-[#FFC300] to-[#ffdd57]' : 'bg-[#d3d3d3]/30'
                    }`}></div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-[#d3d3d3]/30 mb-6">
          {/* Step 1: Personal Information */}
          {currentStep === 1 && (
            <div>
              <h2 className="text-[#000000] text-2xl mb-2">Personal Information</h2>
              <p className="text-[#6f6f6f] mb-6">Tell us about yourself</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#000000] mb-2 font-medium">First Name *</label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-[#000000] mb-2 font-medium">Last Name *</label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                    placeholder="Doe"
                  />
                </div>
                <div>
                  <label className="block text-[#000000] mb-2 font-medium">Email *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                    placeholder="john.doe@example.com"
                  />
                </div>
                <div>
                  <label className="block text-[#000000] mb-2 font-medium">Phone Number *</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[#000000] mb-2 font-medium">Location *</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                    placeholder="San Francisco, CA"
                  />
                </div>
                <div>
                  <label className="block text-[#000000] mb-2 font-medium">LinkedIn Profile</label>
                  <input
                    type="url"
                    value={formData.linkedin}
                    onChange={(e) => handleInputChange('linkedin', e.target.value)}
                    className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                    placeholder="linkedin.com/in/johndoe"
                  />
                </div>
                <div>
                  <label className="block text-[#000000] mb-2 font-medium">Portfolio Website</label>
                  <input
                    type="url"
                    value={formData.portfolio}
                    onChange={(e) => handleInputChange('portfolio', e.target.value)}
                    className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                    placeholder="johndoe.com"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Resume Upload */}
          {currentStep === 2 && (
            <div>
              <h2 className="text-[#000000] text-2xl mb-2">Upload Resume</h2>
              <p className="text-[#6f6f6f] mb-6">Please upload your most recent resume</p>
              
              <div className="border-2 border-dashed border-[#d3d3d3] rounded-xl p-12 text-center hover:border-[#FFC300] transition-all">
                <Upload className="w-12 h-12 text-[#6f6f6f] mx-auto mb-4" />
                <p className="text-[#000000] mb-2">Drag and drop your resume here</p>
                <p className="text-[#6f6f6f] text-sm mb-4">or</p>
                <label className="px-6 py-3 bg-gradient-to-r from-[#023047] to-[#034563] text-[#f6f6f6] rounded-xl hover:shadow-lg transition-all cursor-pointer inline-block font-medium">
                  Browse Files
                  <input 
                    type="file" 
                    className="hidden" 
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => e.target.files && handleInputChange('resumeFile', e.target.files[0])}
                  />
                </label>
                <p className="text-[#6f6f6f] text-xs mt-4">Supported formats: PDF, DOC, DOCX (Max 5MB)</p>
                {formData.resumeFile && (
                  <div className="mt-4 flex items-center justify-center gap-2 text-[#FFC300]">
                    <CheckCircle className="w-5 h-5" />
                    <span>{formData.resumeFile.name}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Cover Letter */}
          {currentStep === 3 && (
            <div>
              <h2 className="text-[#000000] text-2xl mb-2">Cover Letter</h2>
              <p className="text-[#6f6f6f] mb-6">Tell us why you're a great fit for this role</p>
              
              <textarea
                value={formData.coverLetter}
                onChange={(e) => handleInputChange('coverLetter', e.target.value)}
                rows={12}
                className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all resize-none"
                placeholder="Write your cover letter here..."
              />
              <p className="text-[#6f6f6f] text-sm mt-2">{formData.coverLetter.length} characters</p>
            </div>
          )}

          {/* Step 4: Additional Questions */}
          {currentStep === 4 && (
            <div>
              <h2 className="text-[#000000] text-2xl mb-2">Additional Questions</h2>
              <p className="text-[#6f6f6f] mb-6">Help us understand you better</p>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-[#000000] mb-2 font-medium">Years of Experience *</label>
                  <select
                    value={formData.experience}
                    onChange={(e) => handleInputChange('experience', e.target.value)}
                    className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                  >
                    <option value="">Select experience level</option>
                    <option value="0-1">0-1 years</option>
                    <option value="1-3">1-3 years</option>
                    <option value="3-5">3-5 years</option>
                    <option value="5-10">5-10 years</option>
                    <option value="10+">10+ years</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#000000] mb-2 font-medium">When can you start? *</label>
                  <select
                    value={formData.availability}
                    onChange={(e) => handleInputChange('availability', e.target.value)}
                    className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                  >
                    <option value="">Select availability</option>
                    <option value="immediately">Immediately</option>
                    <option value="2-weeks">2 weeks notice</option>
                    <option value="1-month">1 month notice</option>
                    <option value="2-months">2+ months</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#000000] mb-2 font-medium">Expected Salary Range *</label>
                  <input
                    type="text"
                    value={formData.salary}
                    onChange={(e) => handleInputChange('salary', e.target.value)}
                    className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                    placeholder="e.g., $120k - $160k"
                  />
                </div>
                <div>
                  <label className="block text-[#000000] mb-2 font-medium">How did you hear about us?</label>
                  <input
                    type="text"
                    value={formData.referral}
                    onChange={(e) => handleInputChange('referral', e.target.value)}
                    className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                    placeholder="Job board, referral, social media, etc."
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Review & Submit */}
          {currentStep === 5 && (
            <div>
              <h2 className="text-[#000000] text-2xl mb-2">Review Your Application</h2>
              <p className="text-[#6f6f6f] mb-6">Please review your information before submitting</p>
              
              <div className="space-y-6">
                <div className="bg-[#f6f6f6] rounded-xl p-6">
                  <h3 className="text-[#000000] mb-4 flex items-center gap-2">
                    <User className="w-5 h-5 text-[#FFC300]" />
                    Personal Information
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-[#6f6f6f]">Name:</span>
                      <p className="text-[#000000] font-medium">{formData.firstName} {formData.lastName}</p>
                    </div>
                    <div>
                      <span className="text-[#6f6f6f]">Email:</span>
                      <p className="text-[#000000] font-medium">{formData.email}</p>
                    </div>
                    <div>
                      <span className="text-[#6f6f6f]">Phone:</span>
                      <p className="text-[#000000] font-medium">{formData.phone}</p>
                    </div>
                    <div>
                      <span className="text-[#6f6f6f]">Location:</span>
                      <p className="text-[#000000] font-medium">{formData.location}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#f6f6f6] rounded-xl p-6">
                  <h3 className="text-[#000000] mb-4 flex items-center gap-2">
                    <Upload className="w-5 h-5 text-[#FFC300]" />
                    Resume
                  </h3>
                  <p className="text-[#000000]">{formData.resumeFile?.name || 'No file uploaded'}</p>
                </div>

                <div className="bg-[#f6f6f6] rounded-xl p-6">
                  <h3 className="text-[#000000] mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-[#FFC300]" />
                    Cover Letter
                  </h3>
                  <p className="text-[#6f6f6f] text-sm line-clamp-3">{formData.coverLetter || 'No cover letter provided'}</p>
                </div>

                <div className="bg-gradient-to-br from-[#FFC300]/10 to-[#ffdd57]/10 rounded-xl p-6 border-2 border-[#FFC300]/30">
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-[#FFC300] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[#023047] font-medium mb-2">AI Application Score: 95%</p>
                      <p className="text-[#6f6f6f] text-sm">Your application is strong! You have a high chance of getting an interview.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between">
          <button
            onClick={handleBack}
            disabled={currentStep === 1}
            className={`px-6 py-3 rounded-xl font-medium transition-all ${
              currentStep === 1
                ? 'bg-[#d3d3d3]/30 text-[#6f6f6f] cursor-not-allowed'
                : 'bg-white text-[#023047] border-2 border-[#023047] hover:bg-[#023047] hover:text-[#f6f6f6]'
            }`}
          >
            Back
          </button>
          
          {currentStep < totalSteps ? (
            <button
              onClick={handleNext}
              className="px-6 py-3 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] rounded-xl hover:shadow-lg hover:shadow-[#FFC300]/30 transition-all transform hover:scale-105 font-medium"
            >
              Continue
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="px-8 py-3 bg-gradient-to-r from-[#023047] to-[#034563] text-[#FFC300] rounded-xl hover:shadow-lg transition-all transform hover:scale-105 font-medium flex items-center gap-2"
            >
              <CheckCircle className="w-5 h-5" />
              Submit Application
            </button>
          )}
        </div>
      </main>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full mx-auto shadow-2xl border-2 border-[#FFC300]/30 animate-in">
            <div className="flex justify-end mb-4">
              <button
                onClick={handleModalClose}
                className="text-[#6f6f6f] hover:text-[#023047] transition-all hover:rotate-90 transform duration-300"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                <CheckCircle className="w-12 h-12 text-[#023047]" />
              </div>
              
              <h2 className="text-[#000000] text-3xl mb-3">Successfully Submitted!</h2>
              
              <div className="w-16 h-1 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-full mx-auto mb-6"></div>
              
              <p className="text-[#6f6f6f] mb-3">
                Your application has been successfully submitted to
              </p>
              <p className="text-[#023047] font-medium mb-6">
                TechCorp Inc.
              </p>
              
              <div className="bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 rounded-2xl p-4 mb-6 border border-[#FFC300]/20">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-[#FFC300]" />
                  <p className="text-[#023047] font-medium">AI Match: 95%</p>
                </div>
                <p className="text-[#6f6f6f] text-sm">
                  High chance of getting an interview!
                </p>
              </div>
              
              <p className="text-[#6f6f6f] text-sm mb-8">
                We'll notify you via email once the employer reviews your application.
              </p>
              
              <button
                onClick={handleModalClose}
                className="w-full px-8 py-4 bg-gradient-to-r from-[#023047] to-[#034563] text-white rounded-xl hover:shadow-2xl hover:shadow-[#023047]/30 transition-all transform hover:scale-105 active:scale-95 font-medium"
              >
                View Applied Positions
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}