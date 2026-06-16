import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Screen } from '../App';
import { 
  ArrowLeft,
  Save,
  Download,
  Eye,
  Palette,
  Type,
  Layout,
  Sparkles,
  FileText,
  User,
  GraduationCap,
  Briefcase,
  Code,
  Award,
  Plus,
  Trash2,
  Edit2,
  CheckCircle,
  Settings,
  Undo,
  Redo,
  Share2
} from 'lucide-react';
import { useState } from 'react';

interface ResumeEditorProps {
  navigateTo: (screen: Screen) => void;
}

type EditorSection = 'personal' | 'education' | 'experience' | 'skills' | 'projects' | 'additional' | 'customize';

// Resume color themes
const colorThemes = [
  { id: 'professional', name: 'Professional Blue', primary: '#023047', secondary: '#FFC300', accent: '#034563', text: '#000000' },
  { id: 'modern', name: 'Modern Purple', primary: '#6366f1', secondary: '#a855f7', accent: '#8b5cf6', text: '#1f2937' },
  { id: 'elegant', name: 'Elegant Dark', primary: '#1f2937', secondary: '#f59e0b', accent: '#374151', text: '#000000' },
  { id: 'creative', name: 'Creative Teal', primary: '#14b8a6', secondary: '#f97316', accent: '#0d9488', text: '#0f172a' },
  { id: 'minimalist', name: 'Minimalist Gray', primary: '#64748b', secondary: '#0ea5e9', accent: '#475569', text: '#1e293b' },
  { id: 'vibrant', name: 'Vibrant Red', primary: '#dc2626', secondary: '#fbbf24', accent: '#b91c1c', text: '#000000' },
  { id: 'nature', name: 'Nature Green', primary: '#059669', secondary: '#fcd34d', accent: '#047857', text: '#064e3b' },
  { id: 'sunset', name: 'Sunset Orange', primary: '#ea580c', secondary: '#fbbf24', accent: '#c2410c', text: '#000000' }
];

// Font options
const fontOptions = [
  { id: 'inter', name: 'Inter', family: 'Inter, sans-serif', style: 'Modern & Clean' },
  { id: 'roboto', name: 'Roboto', family: 'Roboto, sans-serif', style: 'Professional' },
  { id: 'montserrat', name: 'Montserrat', family: 'Montserrat, sans-serif', style: 'Bold & Strong' },
  { id: 'playfair', name: 'Playfair Display', family: 'Playfair Display, serif', style: 'Elegant' },
  { id: 'lato', name: 'Lato', family: 'Lato, sans-serif', style: 'Friendly' },
  { id: 'opensans', name: 'Open Sans', family: 'Open Sans, sans-serif', style: 'Clear & Readable' },
  { id: 'poppins', name: 'Poppins', family: 'Poppins, sans-serif', style: 'Geometric' },
  { id: 'merriweather', name: 'Merriweather', family: 'Merriweather, serif', style: 'Traditional' }
];

// Template layouts
const templateLayouts = [
  { id: 'modern', name: 'Modern', description: 'Clean two-column layout', thumbnail: '📄' },
  { id: 'classic', name: 'Classic', description: 'Traditional single column', thumbnail: '📋' },
  { id: 'creative', name: 'Creative', description: 'Bold and colorful', thumbnail: '🎨' },
  { id: 'minimal', name: 'Minimal', description: 'Simple and elegant', thumbnail: '✨' },
  { id: 'executive', name: 'Executive', description: 'Professional header', thumbnail: '💼' },
  { id: 'compact', name: 'Compact', description: 'Space-efficient', thumbnail: '📑' }
];

export function ResumeEditor({ navigateTo }: ResumeEditorProps) {
  const [activeSection, setActiveSection] = useState<EditorSection>('personal');
  const [showCustomizePanel, setShowCustomizePanel] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [selectedColor, setSelectedColor] = useState(colorThemes[0]);
  const [selectedFont, setSelectedFont] = useState(fontOptions[0]);
  const [selectedTemplate, setSelectedTemplate] = useState(templateLayouts[0]);

  // Resume data
  const [personalInfo, setPersonalInfo] = useState({
    fullName: 'John Doe',
    title: 'Senior Frontend Developer',
    email: 'john.doe@email.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/johndoe',
    github: 'github.com/johndoe',
    portfolio: 'johndoe.com',
    summary: 'Passionate software engineer with 5+ years of experience in full-stack development, specializing in React, TypeScript, and modern web technologies.'
  });

  const [education, setEducation] = useState([
    {
      id: 1,
      degree: 'Bachelor of Science in Computer Science',
      institution: 'University of California',
      location: 'Berkeley, CA',
      startDate: '2015',
      endDate: '2019',
      gpa: '3.8/4.0',
      achievements: 'Dean\'s List, Computer Science Honor Society'
    }
  ]);

  const [experience, setExperience] = useState([
    {
      id: 1,
      title: 'Senior Frontend Developer',
      company: 'TechCorp Inc.',
      location: 'San Francisco, CA',
      startDate: 'Jan 2021',
      endDate: 'Present',
      current: true,
      description: 'Led development of user-facing features using React and TypeScript. Improved application performance by 40% through code optimization and lazy loading. Mentored 3 junior developers.'
    },
    {
      id: 2,
      title: 'Frontend Developer',
      company: 'StartupXYZ',
      location: 'Austin, TX',
      startDate: 'Jun 2019',
      endDate: 'Dec 2020',
      current: false,
      description: 'Developed responsive web applications using React and Redux. Collaborated with design team to implement pixel-perfect UI components.'
    }
  ]);

  const [skills, setSkills] = useState([
    { id: 1, name: 'React', category: 'Frontend', level: 'Expert' },
    { id: 2, name: 'TypeScript', category: 'Frontend', level: 'Advanced' },
    { id: 3, name: 'Node.js', category: 'Backend', level: 'Advanced' },
    { id: 4, name: 'Python', category: 'Backend', level: 'Intermediate' },
    { id: 5, name: 'AWS', category: 'Cloud', level: 'Intermediate' },
    { id: 6, name: 'Docker', category: 'DevOps', level: 'Intermediate' }
  ]);

  const [projects, setProjects] = useState([
    {
      id: 1,
      name: 'E-commerce Platform',
      description: 'Built a full-stack e-commerce platform with React, Node.js, and MongoDB. Implemented payment integration, inventory management, and order tracking.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      link: 'github.com/johndoe/ecommerce',
      date: '2023'
    }
  ]);

  const [certifications, setCertifications] = useState([
    {
      id: 1,
      name: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services',
      date: '2023',
      credentialId: 'AWS-12345'
    }
  ]);

  const sections = [
    { id: 'personal', name: 'Personal Info', icon: User, color: 'from-[#023047] to-[#034563]' },
    { id: 'education', name: 'Education', icon: GraduationCap, color: 'from-[#6366f1] to-[#8b5cf6]' },
    { id: 'experience', name: 'Experience', icon: Briefcase, color: 'from-[#059669] to-[#047857]' },
    { id: 'skills', name: 'Skills', icon: Code, color: 'from-[#ea580c] to-[#c2410c]' },
    { id: 'projects', name: 'Projects', icon: Award, color: 'from-[#dc2626] to-[#b91c1c]' },
    { id: 'additional', name: 'Additional', icon: Plus, color: 'from-[#14b8a6] to-[#0d9488]' },
    { id: 'customize', name: 'Customize', icon: Palette, color: 'from-[#FFC300] to-[#ffdd57]' }
  ];

  const handleSave = () => {
    alert('Resume saved successfully!');
  };

  const handleDownload = () => {
    alert('Downloading resume as PDF...');
  };

  const handlePreview = () => {
    navigateTo('resume-builder'); // Navigate to preview
  };

  const renderPersonalInfo = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-[#000000] text-xl mb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-[#FFC300]" />
          Personal Information
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[#000000] mb-2 font-medium">Full Name</label>
            <input
              type="text"
              value={personalInfo.fullName}
              onChange={(e) => setPersonalInfo({...personalInfo, fullName: e.target.value})}
              className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
            />
          </div>
          
          <div>
            <label className="block text-[#000000] mb-2 font-medium">Professional Title</label>
            <input
              type="text"
              value={personalInfo.title}
              onChange={(e) => setPersonalInfo({...personalInfo, title: e.target.value})}
              className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
            />
          </div>

          <div>
            <label className="block text-[#000000] mb-2 font-medium">Email</label>
            <input
              type="email"
              value={personalInfo.email}
              onChange={(e) => setPersonalInfo({...personalInfo, email: e.target.value})}
              className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
            />
          </div>

          <div>
            <label className="block text-[#000000] mb-2 font-medium">Phone</label>
            <input
              type="tel"
              value={personalInfo.phone}
              onChange={(e) => setPersonalInfo({...personalInfo, phone: e.target.value})}
              className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
            />
          </div>

          <div>
            <label className="block text-[#000000] mb-2 font-medium">Location</label>
            <input
              type="text"
              value={personalInfo.location}
              onChange={(e) => setPersonalInfo({...personalInfo, location: e.target.value})}
              className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
            />
          </div>

          <div>
            <label className="block text-[#000000] mb-2 font-medium">LinkedIn</label>
            <input
              type="text"
              value={personalInfo.linkedin}
              onChange={(e) => setPersonalInfo({...personalInfo, linkedin: e.target.value})}
              className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
            />
          </div>

          <div>
            <label className="block text-[#000000] mb-2 font-medium">GitHub</label>
            <input
              type="text"
              value={personalInfo.github}
              onChange={(e) => setPersonalInfo({...personalInfo, github: e.target.value})}
              className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
            />
          </div>

          <div>
            <label className="block text-[#000000] mb-2 font-medium">Portfolio Website</label>
            <input
              type="text"
              value={personalInfo.portfolio}
              onChange={(e) => setPersonalInfo({...personalInfo, portfolio: e.target.value})}
              className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="block text-[#000000] mb-2 font-medium">Professional Summary</label>
          <textarea
            value={personalInfo.summary}
            onChange={(e) => setPersonalInfo({...personalInfo, summary: e.target.value})}
            rows={4}
            className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all resize-none"
          />
        </div>
      </div>
    </div>
  );

  const renderCustomize = () => (
    <div className="space-y-6">
      {/* Template Layout */}
      <div>
        <h3 className="text-[#000000] text-xl mb-4 flex items-center gap-2">
          <Layout className="w-5 h-5 text-[#FFC300]" />
          Template Layout
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {templateLayouts.map((template) => (
            <button
              key={template.id}
              onClick={() => setSelectedTemplate(template)}
              className={`p-6 rounded-2xl border-2 transition-all text-left ${
                selectedTemplate.id === template.id
                  ? 'border-[#FFC300] bg-gradient-to-br from-[#FFC300]/10 to-[#ffdd57]/10 shadow-lg'
                  : 'border-[#d3d3d3] hover:border-[#FFC300]/50 bg-white'
              }`}
            >
              <div className="text-4xl mb-3">{template.thumbnail}</div>
              <div className="font-medium text-[#000000] mb-1">{template.name}</div>
              <div className="text-sm text-[#6f6f6f]">{template.description}</div>
              {selectedTemplate.id === template.id && (
                <div className="mt-3 flex items-center gap-2 text-[#FFC300] text-sm">
                  <CheckCircle className="w-4 h-4" />
                  <span>Selected</span>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Color Theme */}
      <div>
        <h3 className="text-[#000000] text-xl mb-4 flex items-center gap-2">
          <Palette className="w-5 h-5 text-[#FFC300]" />
          Color Theme
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {colorThemes.map((theme) => (
            <button
              key={theme.id}
              onClick={() => setSelectedColor(theme)}
              className={`p-4 rounded-2xl border-2 transition-all ${
                selectedColor.id === theme.id
                  ? 'border-[#FFC300] shadow-lg'
                  : 'border-[#d3d3d3] hover:border-[#FFC300]/50'
              }`}
            >
              <div className="flex gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg shadow-md" style={{backgroundColor: theme.primary}}></div>
                <div className="w-8 h-8 rounded-lg shadow-md" style={{backgroundColor: theme.secondary}}></div>
                <div className="w-8 h-8 rounded-lg shadow-md" style={{backgroundColor: theme.accent}}></div>
              </div>
              <div className="text-sm font-medium text-[#000000] text-left">{theme.name}</div>
              {selectedColor.id === theme.id && (
                <div className="mt-2 flex items-center gap-1 text-[#FFC300] text-xs">
                  <CheckCircle className="w-3 h-3" />
                  <span>Active</span>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Font Family */}
      <div>
        <h3 className="text-[#000000] text-xl mb-4 flex items-center gap-2">
          <Type className="w-5 h-5 text-[#FFC300]" />
          Font Family
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fontOptions.map((font) => (
            <button
              key={font.id}
              onClick={() => setSelectedFont(font)}
              className={`p-4 rounded-2xl border-2 transition-all text-left ${
                selectedFont.id === font.id
                  ? 'border-[#FFC300] bg-gradient-to-br from-[#FFC300]/10 to-[#ffdd57]/10 shadow-lg'
                  : 'border-[#d3d3d3] hover:border-[#FFC300]/50 bg-white'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-[#000000]" style={{fontFamily: font.family}}>
                  {font.name}
                </span>
                {selectedFont.id === font.id && (
                  <CheckCircle className="w-5 h-5 text-[#FFC300]" />
                )}
              </div>
              <div className="text-sm text-[#6f6f6f] mb-2">{font.style}</div>
              <div className="text-lg" style={{fontFamily: font.family}}>
                The quick brown fox jumps over the lazy dog
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Preview with Current Settings */}
      <div className="p-6 bg-gradient-to-br from-[#f6f6f6] to-white rounded-2xl border-2 border-[#d3d3d3]">
        <h3 className="text-[#000000] text-xl mb-4 flex items-center gap-2">
          <Eye className="w-5 h-5 text-[#FFC300]" />
          Preview Settings
        </h3>
        <div className="bg-white p-6 rounded-xl shadow-lg border border-[#d3d3d3]/30">
          <div className="mb-4" style={{fontFamily: selectedFont.family}}>
            <h4 className="text-2xl font-bold mb-2" style={{color: selectedColor.primary}}>
              {personalInfo.fullName}
            </h4>
            <p className="text-lg" style={{color: selectedColor.accent}}>
              {personalInfo.title}
            </p>
          </div>
          <div className="h-1 w-20 rounded-full mb-4" style={{backgroundColor: selectedColor.secondary}}></div>
          <div className="text-sm" style={{fontFamily: selectedFont.family, color: selectedColor.text}}>
            <p>{personalInfo.summary}</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'personal':
        return renderPersonalInfo();
      case 'customize':
        return renderCustomize();
      default:
        return (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Edit2 className="w-10 h-10 text-[#023047]" />
            </div>
            <h3 className="text-[#000000] text-xl mb-2">Edit {sections.find(s => s.id === activeSection)?.name}</h3>
            <p className="text-[#6f6f6f]">Section editor coming soon...</p>
          </div>
        );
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
              <div className="flex items-center gap-4">
                <button
                  onClick={() => navigateTo('resume-builder')}
                  className="w-12 h-12 bg-white border-2 border-[#d3d3d3] rounded-xl hover:border-[#FFC300] transition-all flex items-center justify-center group"
                >
                  <ArrowLeft className="w-5 h-5 text-[#6f6f6f] group-hover:text-[#FFC300] transition-colors" />
                </button>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-[#000000] text-2xl sm:text-3xl">Edit Resume</h1>
                    <div className="w-10 h-10 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center shadow-lg">
                      <Edit2 className="w-6 h-6 text-[#023047] animate-pulse" />
                    </div>
                  </div>
                  <p className="text-[#6f6f6f]">Customize your resume with AI-powered suggestions</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleSave}
                  className="px-6 py-3 bg-gradient-to-r from-[#023047] to-[#034563] text-white rounded-xl hover:shadow-lg transition-all flex items-center gap-2 font-medium transform hover:scale-105"
                >
                  <Save className="w-5 h-5" />
                  <span className="hidden sm:inline">Save</span>
                </button>
                
                <button
                  onClick={handlePreview}
                  className="px-6 py-3 bg-white border-2 border-[#023047] text-[#023047] rounded-xl hover:bg-[#023047] hover:text-white transition-all flex items-center gap-2 font-medium"
                >
                  <Eye className="w-5 h-5" />
                  <span className="hidden sm:inline">Preview</span>
                </button>

                <button
                  onClick={handleDownload}
                  className="px-6 py-3 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] rounded-xl hover:shadow-lg hover:shadow-[#FFC300]/30 transition-all flex items-center gap-2 font-medium transform hover:scale-105"
                >
                  <Download className="w-5 h-5" />
                  <span className="hidden sm:inline">Download</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Section Navigation */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-4 shadow-xl border border-[#d3d3d3]/30 sticky top-24">
                <h3 className="text-[#000000] font-medium mb-4 px-2">Resume Sections</h3>
                <div className="space-y-2">
                  {sections.map((section) => {
                    const Icon = section.icon;
                    return (
                      <button
                        key={section.id}
                        onClick={() => setActiveSection(section.id as EditorSection)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                          activeSection === section.id
                            ? 'bg-gradient-to-r ' + section.color + ' text-white shadow-lg'
                            : 'text-[#6f6f6f] hover:bg-[#f6f6f6]'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="font-medium">{section.name}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Quick Actions */}
                <div className="mt-6 pt-6 border-t border-[#d3d3d3]/30">
                  <h4 className="text-[#6f6f6f] text-sm font-medium mb-3 px-2">Quick Actions</h4>
                  <div className="space-y-2">
                    <button className="w-full flex items-center gap-3 px-4 py-2 rounded-xl text-[#6f6f6f] hover:bg-[#f6f6f6] transition-all text-sm">
                      <Undo className="w-4 h-4" />
                      <span>Undo</span>
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-2 rounded-xl text-[#6f6f6f] hover:bg-[#f6f6f6] transition-all text-sm">
                      <Redo className="w-4 h-4" />
                      <span>Redo</span>
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-2 rounded-xl text-[#6f6f6f] hover:bg-[#f6f6f6] transition-all text-sm">
                      <Share2 className="w-4 h-4" />
                      <span>Share</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Area */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-[#d3d3d3]/30">
                {renderContent()}
              </div>

              {/* AI Suggestions Panel */}
              <div className="mt-6 bg-gradient-to-br from-[#023047] to-[#034563] rounded-2xl p-6 shadow-xl border border-[#FFC300]/30">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-[#023047] animate-pulse" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-medium mb-2">AI-Powered Suggestions</h3>
                    <p className="text-[#f6f6f6]/80 text-sm mb-4">
                      Get intelligent recommendations to improve your resume based on industry standards and job market trends.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white rounded-lg text-sm">
                        💡 Add action verbs
                      </span>
                      <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white rounded-lg text-sm">
                        📊 Include metrics
                      </span>
                      <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white rounded-lg text-sm">
                        🎯 Optimize keywords
                      </span>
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