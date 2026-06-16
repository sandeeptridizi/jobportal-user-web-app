import { Sidebar } from './Sidebar';
import { Screen } from '../App';
import { ArrowLeft, Upload, DollarSign, Clock, CheckCircle, Sparkles, FileText, Link as LinkIcon, Image, X, Briefcase, Calendar } from 'lucide-react';
import { useState } from 'react';

interface FreelancingApplicationProps {
  navigateTo: (screen: Screen) => void;
}

export function FreelancingApplication({ navigateTo }: FreelancingApplicationProps) {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [formData, setFormData] = useState({
    coverLetter: '',
    proposedBudget: '',
    timeline: '',
    milestones: '',
    portfolioLinks: [''],
    portfolioFiles: [] as File[],
    hourlyRate: '',
    estimatedHours: '',
    availability: ''
  });

  const project = {
    title: 'E-commerce Website Development',
    client: 'TechRetail Inc.',
    budget: '$2,500 - $4,000',
    duration: '4-6 weeks',
    category: 'Web Development',
    aiMatch: 95
  };

  const handleInputChange = (field: string, value: string | File[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAddPortfolioLink = () => {
    setFormData(prev => ({
      ...prev,
      portfolioLinks: [...prev.portfolioLinks, '']
    }));
  };

  const handlePortfolioLinkChange = (index: number, value: string) => {
    const newLinks = [...formData.portfolioLinks];
    newLinks[index] = value;
    setFormData(prev => ({ ...prev, portfolioLinks: newLinks }));
  };

  const handleRemovePortfolioLink = (index: number) => {
    const newLinks = formData.portfolioLinks.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, portfolioLinks: newLinks }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setFormData(prev => ({
        ...prev,
        portfolioFiles: [...prev.portfolioFiles, ...filesArray]
      }));
    }
  };

  const handleRemoveFile = (index: number) => {
    const newFiles = formData.portfolioFiles.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, portfolioFiles: newFiles }));
  };

  const handleSubmit = () => {
    setShowSuccessModal(true);
  };

  const handleModalClose = () => {
    setShowSuccessModal(false);
    navigateTo('freelancing');
  };

  const calculateTotal = () => {
    const rate = parseFloat(formData.hourlyRate) || 0;
    const hours = parseFloat(formData.estimatedHours) || 0;
    return (rate * hours).toFixed(2);
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f6f6f6] to-[#ffffff]">
      <Sidebar currentScreen="freelancing" navigateTo={navigateTo} />
      
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigateTo('freelancing')}
            className="flex items-center gap-2 text-[#023047] hover:text-[#FFC300] transition-colors mb-4 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Projects</span>
          </button>
          
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-[#000000] text-2xl sm:text-3xl lg:text-4xl">Submit Proposal</h1>
            <div className="w-10 h-10 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center shadow-lg">
              <Sparkles className="w-6 h-6 text-[#023047] animate-pulse" />
            </div>
          </div>
          <p className="text-[#6f6f6f]">Submit your proposal with portfolio and pricing details</p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Project Overview Card */}
          <div className="bg-white rounded-2xl shadow-lg border-2 border-[#FFC300]/30 p-6 mb-6">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-gradient-to-r from-[#023047] to-[#034563] rounded-xl flex items-center justify-center flex-shrink-0">
                <Briefcase className="w-7 h-7 text-[#FFC300]" />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h2 className="text-[#000000] text-2xl mb-1">{project.title}</h2>
                    <p className="text-[#6f6f6f]">by <span className="text-[#023047] font-medium">{project.client}</span></p>
                  </div>
                  <div className="px-4 py-2 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] rounded-xl font-medium shadow-md flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    {project.aiMatch}% Match
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-[#FFC300]" />
                    <div>
                      <p className="text-[#6f6f6f] text-xs">Budget</p>
                      <p className="text-[#000000] font-medium">{project.budget}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-[#FFC300]" />
                    <div>
                      <p className="text-[#6f6f6f] text-xs">Duration</p>
                      <p className="text-[#000000] font-medium">{project.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-[#FFC300]" />
                    <div>
                      <p className="text-[#6f6f6f] text-xs">Category</p>
                      <p className="text-[#000000] font-medium">{project.category}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Application Form */}
          <div className="space-y-6">
            {/* Cover Letter */}
            <div className="bg-white rounded-2xl shadow-lg border border-[#d3d3d3]/30 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-[#023047] to-[#034563] rounded-xl flex items-center justify-center">
                  <FileText className="w-5 h-5 text-[#FFC300]" />
                </div>
                <h3 className="text-[#000000] text-xl">Cover Letter</h3>
              </div>
              <p className="text-[#6f6f6f] text-sm mb-4">Explain why you're the best fit for this project</p>
              <textarea
                value={formData.coverLetter}
                onChange={(e) => handleInputChange('coverLetter', e.target.value)}
                rows={8}
                placeholder="Dear Client,&#10;&#10;I am excited to submit my proposal for your project...&#10;&#10;Best regards,"
                className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] resize-none transition-all"
              />
            </div>

            {/* Portfolio Section */}
            <div className="bg-white rounded-2xl shadow-lg border border-[#d3d3d3]/30 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center">
                  <Image className="w-5 h-5 text-[#023047]" />
                </div>
                <h3 className="text-[#000000] text-xl">Portfolio</h3>
              </div>
              <p className="text-[#6f6f6f] text-sm mb-6">Showcase your relevant work</p>

              {/* Portfolio Links */}
              <div className="mb-6">
                <label className="block text-[#000000] mb-3 font-medium">Portfolio Links</label>
                <div className="space-y-3">
                  {formData.portfolioLinks.map((link, index) => (
                    <div key={index} className="flex gap-2">
                      <div className="flex-1 relative">
                        <LinkIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#6f6f6f]" />
                        <input
                          type="url"
                          value={link}
                          onChange={(e) => handlePortfolioLinkChange(index, e.target.value)}
                          placeholder="https://yourportfolio.com/project"
                          className="w-full pl-12 pr-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                        />
                      </div>
                      {formData.portfolioLinks.length > 1 && (
                        <button
                          onClick={() => handleRemovePortfolioLink(index)}
                          className="px-4 py-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-all"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                <button
                  onClick={handleAddPortfolioLink}
                  className="mt-3 px-4 py-2 bg-[#f6f6f6] text-[#023047] rounded-xl hover:bg-[#d3d3d3]/30 transition-all font-medium flex items-center gap-2"
                >
                  + Add Another Link
                </button>
              </div>

              {/* Portfolio Files */}
              <div>
                <label className="block text-[#000000] mb-3 font-medium">Upload Work Samples</label>
                <div className="border-2 border-dashed border-[#d3d3d3] rounded-xl p-8 text-center hover:border-[#FFC300] transition-all cursor-pointer bg-[#f6f6f6]/30">
                  <input
                    type="file"
                    multiple
                    accept="image/*,.pdf,.doc,.docx"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="portfolio-upload"
                  />
                  <label htmlFor="portfolio-upload" className="cursor-pointer">
                    <Upload className="w-12 h-12 text-[#FFC300] mx-auto mb-3" />
                    <p className="text-[#000000] font-medium mb-1">Click to upload or drag and drop</p>
                    <p className="text-[#6f6f6f] text-sm">Images, PDFs, or Documents (Max 10MB each)</p>
                  </label>
                </div>

                {/* Uploaded Files */}
                {formData.portfolioFiles.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {formData.portfolioFiles.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-[#f6f6f6] rounded-xl border border-[#d3d3d3]/30">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-r from-[#023047] to-[#034563] rounded-lg flex items-center justify-center">
                            <FileText className="w-5 h-5 text-[#FFC300]" />
                          </div>
                          <div>
                            <p className="text-[#000000] font-medium">{file.name}</p>
                            <p className="text-[#6f6f6f] text-xs">{(file.size / 1024).toFixed(2)} KB</p>
                          </div>
                        </div>
                        <button
                          onClick={() => handleRemoveFile(index)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Pricing Section */}
            <div className="bg-white rounded-2xl shadow-lg border border-[#d3d3d3]/30 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-[#023047]" />
                </div>
                <h3 className="text-[#000000] text-xl">Pricing & Timeline</h3>
              </div>
              <p className="text-[#6f6f6f] text-sm mb-6">Set your rates and project timeline</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-[#000000] mb-2 font-medium">Proposed Budget *</label>
                    <div className="relative">
                      <DollarSign className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#6f6f6f]" />
                      <input
                        type="number"
                        value={formData.proposedBudget}
                        onChange={(e) => handleInputChange('proposedBudget', e.target.value)}
                        placeholder="3,000"
                        className="w-full pl-12 pr-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[#000000] mb-2 font-medium">Hourly Rate (Optional)</label>
                    <div className="relative">
                      <DollarSign className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#6f6f6f]" />
                      <input
                        type="number"
                        value={formData.hourlyRate}
                        onChange={(e) => handleInputChange('hourlyRate', e.target.value)}
                        placeholder="50"
                        className="w-full pl-12 pr-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[#000000] mb-2 font-medium">Estimated Hours (Optional)</label>
                    <div className="relative">
                      <Clock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#6f6f6f]" />
                      <input
                        type="number"
                        value={formData.estimatedHours}
                        onChange={(e) => handleInputChange('estimatedHours', e.target.value)}
                        placeholder="60"
                        className="w-full pl-12 pr-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                      />
                    </div>
                  </div>

                  {formData.hourlyRate && formData.estimatedHours && (
                    <div className="p-4 bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 rounded-xl border border-[#FFC300]/20">
                      <p className="text-[#6f6f6f] text-sm mb-1">Total Estimated Cost</p>
                      <p className="text-[#023047] text-2xl font-semibold">${calculateTotal()}</p>
                    </div>
                  )}
                </div>

                {/* Right Column */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-[#000000] mb-2 font-medium">Project Timeline *</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#6f6f6f]" />
                      <input
                        type="text"
                        value={formData.timeline}
                        onChange={(e) => handleInputChange('timeline', e.target.value)}
                        placeholder="5 weeks"
                        className="w-full pl-12 pr-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[#000000] mb-2 font-medium">Availability *</label>
                    <select
                      value={formData.availability}
                      onChange={(e) => handleInputChange('availability', e.target.value)}
                      className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                    >
                      <option value="">Select availability</option>
                      <option value="full-time">Full-time (40+ hrs/week)</option>
                      <option value="part-time">Part-time (20-30 hrs/week)</option>
                      <option value="flexible">Flexible (10-20 hrs/week)</option>
                      <option value="weekends">Weekends only</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[#000000] mb-2 font-medium">Milestones & Deliverables</label>
                    <textarea
                      value={formData.milestones}
                      onChange={(e) => handleInputChange('milestones', e.target.value)}
                      rows={5}
                      placeholder="Week 1: Design mockups&#10;Week 2-3: Frontend development&#10;Week 4: Backend integration&#10;Week 5: Testing & deployment"
                      className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] resize-none transition-all"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex gap-4">
              <button
                onClick={() => navigateTo('freelancing')}
                className="px-8 py-4 bg-white text-[#023047] border-2 border-[#023047] rounded-xl hover:bg-[#023047] hover:text-white transition-all font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 px-8 py-4 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] rounded-xl hover:shadow-2xl hover:shadow-[#FFC300]/30 transition-all transform hover:scale-[1.02] active:scale-[0.98] font-medium flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-5 h-5" />
                Submit Proposal
              </button>
            </div>
          </div>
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
              
              <h2 className="text-[#000000] text-3xl mb-3">Proposal Submitted!</h2>
              
              <div className="w-16 h-1 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-full mx-auto mb-6"></div>
              
              <p className="text-[#6f6f6f] mb-3">
                Your proposal has been successfully submitted to
              </p>
              <p className="text-[#023047] font-medium mb-6">
                {project.client}
              </p>
              
              <div className="bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 rounded-2xl p-4 mb-6 border border-[#FFC300]/20">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-[#FFC300]" />
                  <p className="text-[#023047] font-medium">AI Match: {project.aiMatch}%</p>
                </div>
                <p className="text-[#6f6f6f] text-sm">
                  High chance of winning this project!
                </p>
              </div>
              
              <p className="text-[#6f6f6f] text-sm mb-8">
                The client will review your proposal and get back to you within 2-3 business days.
              </p>
              
              <button
                onClick={handleModalClose}
                className="w-full px-8 py-4 bg-gradient-to-r from-[#023047] to-[#034563] text-white rounded-xl hover:shadow-2xl hover:shadow-[#023047]/30 transition-all transform hover:scale-105 active:scale-95 font-medium"
              >
                Browse More Projects
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
