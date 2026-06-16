import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Screen } from '../App';
import { 
  FileText,
  Download,
  Eye,
  Edit2,
  Trash2,
  Plus,
  Star,
  Calendar,
  Sparkles,
  Copy,
  Share2,
  MoreVertical,
  Check
} from 'lucide-react';
import { useState } from 'react';

interface SavedResumesProps {
  navigateTo: (screen: Screen) => void;
}

export function SavedResumes({ navigateTo }: SavedResumesProps) {
  const [selectedResume, setSelectedResume] = useState<string | null>(null);

  // Mock saved resumes data
  const savedResumes = [
    {
      id: '1',
      name: 'Software Engineer Resume',
      template: 'Modern Professional',
      lastModified: '2 hours ago',
      createdDate: 'Dec 14, 2024',
      isPrimary: true,
      color: 'Professional Blue',
      font: 'Inter',
      downloads: 15,
      views: 43
    },
    {
      id: '2',
      name: 'Frontend Developer CV',
      template: 'Creative Portfolio',
      lastModified: '1 day ago',
      createdDate: 'Dec 13, 2024',
      isPrimary: false,
      color: 'Modern Purple',
      font: 'Poppins',
      downloads: 8,
      views: 22
    },
    {
      id: '3',
      name: 'Full Stack Application',
      template: 'Classic',
      lastModified: '3 days ago',
      createdDate: 'Dec 11, 2024',
      isPrimary: false,
      color: 'Elegant Dark',
      font: 'Roboto',
      downloads: 12,
      views: 31
    },
    {
      id: '4',
      name: 'Tech Lead Resume',
      template: 'Executive',
      lastModified: '1 week ago',
      createdDate: 'Dec 8, 2024',
      isPrimary: false,
      color: 'Nature Green',
      font: 'Montserrat',
      downloads: 20,
      views: 67
    }
  ];

  const handleEdit = (resumeId: string) => {
    navigateTo('resume-editor');
  };

  const handlePreview = (resumeId: string) => {
    alert(`Opening preview for resume ${resumeId}`);
  };

  const handleDownload = (resumeId: string) => {
    alert(`Downloading resume ${resumeId} as PDF`);
  };

  const handleDuplicate = (resumeId: string) => {
    alert(`Creating duplicate of resume ${resumeId}`);
  };

  const handleDelete = (resumeId: string) => {
    if (confirm('Are you sure you want to delete this resume?')) {
      alert(`Resume ${resumeId} deleted`);
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f6f6f6] to-[#ffffff]">
      <Sidebar currentScreen="resume-builder" navigateTo={navigateTo} />
      
      <main className="flex-1 overflow-x-hidden">
        <TopBar navigateTo={navigateTo} />
        
        <div className="pt-20 px-4 sm:px-6 lg:px-8 pb-8">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-[#000000] text-2xl sm:text-3xl">My Resumes</h1>
                  <div className="w-10 h-10 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center shadow-lg">
                    <FileText className="w-6 h-6 text-[#023047] animate-pulse" />
                  </div>
                </div>
                <p className="text-[#6f6f6f]">Manage and customize your professional resumes</p>
              </div>

              <button
                onClick={() => navigateTo('resume-builder')}
                className="px-6 py-3 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] rounded-xl hover:shadow-lg hover:shadow-[#FFC300]/30 transition-all flex items-center gap-2 font-medium transform hover:scale-105"
              >
                <Plus className="w-5 h-5" />
                <span>Create New Resume</span>
              </button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
              <div className="flex items-center justify-between mb-2">
                <FileText className="w-8 h-8 text-[#023047]" />
                <span className="text-2xl font-bold text-[#023047]">{savedResumes.length}</span>
              </div>
              <p className="text-[#6f6f6f] text-sm">Total Resumes</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
              <div className="flex items-center justify-between mb-2">
                <Download className="w-8 h-8 text-[#059669]" />
                <span className="text-2xl font-bold text-[#059669]">
                  {savedResumes.reduce((acc, r) => acc + r.downloads, 0)}
                </span>
              </div>
              <p className="text-[#6f6f6f] text-sm">Total Downloads</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
              <div className="flex items-center justify-between mb-2">
                <Eye className="w-8 h-8 text-[#6366f1]" />
                <span className="text-2xl font-bold text-[#6366f1]">
                  {savedResumes.reduce((acc, r) => acc + r.views, 0)}
                </span>
              </div>
              <p className="text-[#6f6f6f] text-sm">Total Views</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
              <div className="flex items-center justify-between mb-2">
                <Star className="w-8 h-8 text-[#FFC300]" />
                <span className="text-2xl font-bold text-[#FFC300]">1</span>
              </div>
              <p className="text-[#6f6f6f] text-sm">Primary Resume</p>
            </div>
          </div>

          {/* Resumes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {savedResumes.map((resume) => (
              <div
                key={resume.id}
                className="bg-white rounded-2xl shadow-xl border border-[#d3d3d3]/30 overflow-hidden hover:border-[#FFC300]/50 transition-all group"
              >
                {/* Resume Preview */}
                <div className="bg-gradient-to-br from-[#f6f6f6] to-white p-6 h-64 relative overflow-hidden">
                  {resume.isPrimary && (
                    <div className="absolute top-3 right-3 z-10">
                      <div className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#023047] rounded-lg text-xs font-medium shadow-lg">
                        <Star className="w-3 h-3 fill-current" />
                        <span>Primary</span>
                      </div>
                    </div>
                  )}

                  {/* Mock Resume Document */}
                  <div className="bg-white border-2 border-[#d3d3d3] rounded-lg h-full p-4 shadow-lg group-hover:scale-105 transition-transform duration-300">
                    <div className="h-4 bg-gradient-to-r from-[#023047] to-[#034563] rounded mb-2"></div>
                    <div className="h-2 bg-[#d3d3d3]/50 rounded w-3/4 mb-1"></div>
                    <div className="h-2 bg-[#d3d3d3]/50 rounded w-1/2 mb-4"></div>
                    <div className="space-y-2">
                      <div className="h-2 bg-[#6f6f6f]/30 rounded"></div>
                      <div className="h-2 bg-[#6f6f6f]/30 rounded w-5/6"></div>
                      <div className="h-2 bg-[#6f6f6f]/30 rounded w-4/5"></div>
                      <div className="h-1 bg-[#FFC300] rounded w-1/4 mt-3"></div>
                      <div className="h-2 bg-[#6f6f6f]/20 rounded w-full"></div>
                      <div className="h-2 bg-[#6f6f6f]/20 rounded w-3/4"></div>
                    </div>
                  </div>
                </div>

                {/* Resume Details */}
                <div className="p-6">
                  <h3 className="text-[#000000] mb-2 line-clamp-1">{resume.name}</h3>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-gradient-to-r from-[#023047]/10 to-[#034563]/10 text-[#023047] rounded-lg text-xs font-medium border border-[#023047]/20">
                      {resume.template}
                    </span>
                  </div>

                  <div className="space-y-2 mb-4 text-sm text-[#6f6f6f]">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#FFC300]" />
                      <span>Modified {resume.lastModified}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Download className="w-4 h-4 text-[#FFC300]" />
                      <span>{resume.downloads} downloads</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Eye className="w-4 h-4 text-[#FFC300]" />
                      <span>{resume.views} views</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleEdit(resume.id)}
                      className="px-4 py-2 bg-gradient-to-r from-[#023047] to-[#034563] text-white rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2 text-sm font-medium"
                    >
                      <Edit2 className="w-4 h-4" />
                      <span>Edit</span>
                    </button>
                    
                    <button
                      onClick={() => handlePreview(resume.id)}
                      className="px-4 py-2 bg-white border-2 border-[#FFC300] text-[#FFC300] rounded-xl hover:bg-[#FFC300] hover:text-[#000000] transition-all flex items-center justify-center gap-2 text-sm font-medium"
                    >
                      <Eye className="w-4 h-4" />
                      <span>View</span>
                    </button>
                  </div>

                  {/* More Actions */}
                  <div className="mt-3 pt-3 border-t border-[#d3d3d3]/30">
                    <div className="flex items-center justify-between gap-2">
                      <button
                        onClick={() => handleDownload(resume.id)}
                        className="flex items-center gap-2 text-[#6f6f6f] hover:text-[#023047] transition-colors text-sm"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download</span>
                      </button>
                      
                      <button
                        onClick={() => handleDuplicate(resume.id)}
                        className="flex items-center gap-2 text-[#6f6f6f] hover:text-[#023047] transition-colors text-sm"
                      >
                        <Copy className="w-4 h-4" />
                        <span>Duplicate</span>
                      </button>
                      
                      <button
                        onClick={() => handleDelete(resume.id)}
                        className="flex items-center gap-2 text-[#6f6f6f] hover:text-red-500 transition-colors text-sm"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* AI Tips */}
          <div className="mt-8 bg-gradient-to-br from-[#023047] to-[#034563] rounded-2xl p-6 sm:p-8 shadow-xl border border-[#FFC300]/30">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-6 h-6 text-[#023047] animate-pulse" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-medium mb-2">Pro Tips for Resume Management</h3>
                <ul className="text-[#f6f6f6]/80 text-sm space-y-2">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#FFC300] flex-shrink-0 mt-0.5" />
                    <span>Create different versions of your resume for different job types</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#FFC300] flex-shrink-0 mt-0.5" />
                    <span>Update your primary resume regularly with new skills and experiences</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#FFC300] flex-shrink-0 mt-0.5" />
                    <span>Use our AI-powered color and font customization to match company branding</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#FFC300] flex-shrink-0 mt-0.5" />
                    <span>Download PDF versions before applying to ensure formatting consistency</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
