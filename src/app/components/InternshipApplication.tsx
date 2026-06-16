import { Sidebar } from './Sidebar';
import { Screen } from '../App';
import { ArrowLeft, User, Mail, Phone, GraduationCap, Upload, FileText, CheckCircle, Sparkles, Clock, X } from 'lucide-react';
import { useState } from 'react';

interface InternshipApplicationProps {
  navigateTo: (screen: Screen) => void;
}

export function InternshipApplication({ navigateTo }: InternshipApplicationProps) {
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
    github: '',
    
    // Step 2: Education
    university: '',
    degree: '',
    major: '',
    graduationYear: '',
    gpa: '',
    
    // Step 3: Resume & Portfolio
    resumeFile: null as File | null,
    portfolioUrl: '',
    
    // Step 4: Motivation
    motivation: '',
    skills: '',
    availability: ''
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
    // Handle application submission
    setShowSuccessModal(true);
  };

  const steps = [
    { number: 1, title: 'Personal Info', icon: User },
    { number: 2, title: 'Education', icon: GraduationCap },
    { number: 3, title: 'Resume', icon: Upload },
    { number: 4, title: 'Motivation', icon: FileText },
    { number: 5, title: 'Review', icon: CheckCircle }
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f6f6f6] to-[#ffffff]">
      <Sidebar currentScreen="internships" navigateTo={navigateTo} />
      
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        {/* Back Button */}
        <button 
          onClick={() => navigateTo('internship-view')}
          className="flex items-center gap-2 text-[#6f6f6f] hover:text-[#023047] mb-6 transition-all group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Internship Details</span>
        </button>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <h1 className="text-[#000000] text-2xl sm:text-3xl lg:text-4xl">Internship Application</h1>
            <Sparkles className="w-6 h-6 text-[#FFC300] animate-pulse" />
          </div>
          <p className="text-[#6f6f6f]">Frontend Developer Intern at TechCorp Inc.</p>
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
                    placeholder="john.doe@university.edu"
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
                  <label className="block text-[#000000] mb-2 font-medium">Current Location *</label>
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
                  <label className="block text-[#000000] mb-2 font-medium">GitHub Profile</label>
                  <input
                    type="url"
                    value={formData.github}
                    onChange={(e) => handleInputChange('github', e.target.value)}
                    className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                    placeholder="github.com/johndoe"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Education */}
          {currentStep === 2 && (
            <div>
              <h2 className="text-[#000000] text-2xl mb-2">Educational Background</h2>
              <p className="text-[#6f6f6f] mb-6">Share your academic information</p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-[#000000] mb-2 font-medium">University/College *</label>
                  <input
                    type="text"
                    value={formData.university}
                    onChange={(e) => handleInputChange('university', e.target.value)}
                    className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                    placeholder="Stanford University"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#000000] mb-2 font-medium">Degree *</label>
                    <select
                      value={formData.degree}
                      onChange={(e) => handleInputChange('degree', e.target.value)}
                      className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                    >
                      <option value="">Select degree</option>
                      <option value="bachelors">Bachelor's</option>
                      <option value="masters">Master's</option>
                      <option value="phd">Ph.D.</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[#000000] mb-2 font-medium">Major *</label>
                    <input
                      type="text"
                      value={formData.major}
                      onChange={(e) => handleInputChange('major', e.target.value)}
                      className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                      placeholder="Computer Science"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#000000] mb-2 font-medium">Expected Graduation Year *</label>
                    <input
                      type="text"
                      value={formData.graduationYear}
                      onChange={(e) => handleInputChange('graduationYear', e.target.value)}
                      className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                      placeholder="2025"
                    />
                  </div>
                  <div>
                    <label className="block text-[#000000] mb-2 font-medium">GPA (Optional)</label>
                    <input
                      type="text"
                      value={formData.gpa}
                      onChange={(e) => handleInputChange('gpa', e.target.value)}
                      className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                      placeholder="3.8/4.0"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Resume & Portfolio */}
          {currentStep === 3 && (
            <div>
              <h2 className="text-[#000000] text-2xl mb-2">Resume & Portfolio</h2>
              <p className="text-[#6f6f6f] mb-6">Upload your resume and share your work</p>
              
              <div className="space-y-6">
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

                <div>
                  <label className="block text-[#000000] mb-2 font-medium">Portfolio / Project Links</label>
                  <input
                    type="url"
                    value={formData.portfolioUrl}
                    onChange={(e) => handleInputChange('portfolioUrl', e.target.value)}
                    className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                    placeholder="Link to your portfolio, GitHub projects, or personal website"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Motivation & Skills */}
          {currentStep === 4 && (
            <div>
              <h2 className="text-[#000000] text-2xl mb-2">Motivation & Skills</h2>
              <p className="text-[#6f6f6f] mb-6">Tell us why you're excited about this internship</p>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-[#000000] mb-2 font-medium">Why do you want this internship? *</label>
                  <textarea
                    value={formData.motivation}
                    onChange={(e) => handleInputChange('motivation', e.target.value)}
                    rows={8}
                    className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all resize-none"
                    placeholder="Describe your interest in this internship and what you hope to learn..."
                  />
                  <p className="text-[#6f6f6f] text-sm mt-2">{formData.motivation.length} characters</p>
                </div>

                <div>
                  <label className="block text-[#000000] mb-2 font-medium">Relevant Skills & Technologies *</label>
                  <textarea
                    value={formData.skills}
                    onChange={(e) => handleInputChange('skills', e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all resize-none"
                    placeholder="List your relevant skills, programming languages, frameworks, etc."
                  />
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
                    <option value="summer-2024">Summer 2024</option>
                    <option value="fall-2024">Fall 2024</option>
                    <option value="spring-2025">Spring 2025</option>
                    <option value="summer-2025">Summer 2025</option>
                  </select>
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
                    <GraduationCap className="w-5 h-5 text-[#FFC300]" />
                    Education
                  </h3>
                  <div className="text-sm space-y-2">
                    <div>
                      <span className="text-[#6f6f6f]">University:</span>
                      <p className="text-[#000000] font-medium">{formData.university}</p>
                    </div>
                    <div>
                      <span className="text-[#6f6f6f]">Degree & Major:</span>
                      <p className="text-[#000000] font-medium">{formData.degree} in {formData.major}</p>
                    </div>
                    <div>
                      <span className="text-[#6f6f6f]">Graduation:</span>
                      <p className="text-[#000000] font-medium">{formData.graduationYear}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#f6f6f6] rounded-xl p-6">
                  <h3 className="text-[#000000] mb-4 flex items-center gap-2">
                    <Upload className="w-5 h-5 text-[#FFC300]" />
                    Resume & Portfolio
                  </h3>
                  <p className="text-[#000000] text-sm mb-2">Resume: {formData.resumeFile?.name || 'No file uploaded'}</p>
                  <p className="text-[#000000] text-sm">Portfolio: {formData.portfolioUrl || 'Not provided'}</p>
                </div>

                <div className="bg-[#f6f6f6] rounded-xl p-6">
                  <h3 className="text-[#000000] mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-[#FFC300]" />
                    Motivation & Availability
                  </h3>
                  <p className="text-[#6f6f6f] text-sm line-clamp-3 mb-3">{formData.motivation || 'No motivation provided'}</p>
                  <p className="text-[#000000] text-sm">Available: {formData.availability || 'Not specified'}</p>
                </div>

                <div className="bg-gradient-to-br from-[#FFC300]/10 to-[#ffdd57]/10 rounded-xl p-6 border-2 border-[#FFC300]/30">
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-[#FFC300] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[#023047] font-medium mb-2">AI Application Score: 93%</p>
                      <p className="text-[#6f6f6f] text-sm">Your application looks great! Your skills align well with this internship.</p>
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
                onClick={() => { setShowSuccessModal(false); navigateTo('applied-jobs'); }}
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
                Your internship application has been successfully submitted to
              </p>
              <p className="text-[#023047] font-medium mb-6">
                TechCorp Inc.
              </p>
              
              <div className="bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 rounded-2xl p-4 mb-6 border border-[#FFC300]/20">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-[#FFC300]" />
                  <p className="text-[#023047] font-medium">AI Match: 93%</p>
                </div>
                <p className="text-[#6f6f6f] text-sm">
                  Your skills align well with this internship!
                </p>
              </div>
              
              <p className="text-[#6f6f6f] text-sm mb-8">
                We'll notify you via email once the employer reviews your application.
              </p>
              
              <button
                onClick={() => navigateTo('applied-jobs')}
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