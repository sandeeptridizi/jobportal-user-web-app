import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Screen } from '../App';
import { 
  FileText, 
  User, 
  GraduationCap, 
  Briefcase, 
  Code, 
  Award, 
  Globe, 
  Star,
  Download,
  Eye,
  Sparkles,
  Plus,
  Trash2,
  Edit,
  Save,
  Layout,
  Palette,
  CheckCircle,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';
import { useState } from 'react';

interface ResumeBuilderProps {
  navigateTo: (screen: Screen) => void;
}

type BuilderStep = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export function ResumeBuilder({ navigateTo }: ResumeBuilderProps) {
  const [currentStep, setCurrentStep] = useState<BuilderStep>(1);

  // Mock data
  const [personalInfo, setPersonalInfo] = useState({
    fullName: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/johndoe',
    github: 'github.com/johndoe',
    portfolio: 'johndoe.com',
    summary: 'Passionate software engineer with 5+ years of experience in full-stack development.'
  });

  const [education, setEducation] = useState([
    {
      id: 1,
      degree: 'Bachelor of Science in Computer Science',
      institution: 'University of California',
      location: 'Berkeley, CA',
      startDate: '2015',
      endDate: '2019',
      gpa: '3.8/4.0'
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
      description: 'Led development of user-facing features using React and TypeScript. Improved application performance by 40%.'
    },
    {
      id: 2,
      title: 'Frontend Developer',
      company: 'StartupXYZ',
      location: 'Austin, TX',
      startDate: 'Jun 2019',
      endDate: 'Dec 2020',
      description: 'Developed responsive web applications and collaborated with design team.'
    }
  ]);

  const [skills, setSkills] = useState([
    { id: 1, name: 'React', level: 'Expert' },
    { id: 2, name: 'TypeScript', level: 'Advanced' },
    { id: 3, name: 'Node.js', level: 'Advanced' },
    { id: 4, name: 'Python', level: 'Intermediate' },
    { id: 5, name: 'AWS', level: 'Intermediate' }
  ]);

  const [projects, setProjects] = useState([
    {
      id: 1,
      name: 'E-commerce Platform',
      description: 'Built a full-stack e-commerce platform with React, Node.js, and MongoDB',
      technologies: ['React', 'Node.js', 'MongoDB'],
      link: 'github.com/johndoe/ecommerce'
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

  const [languages, setLanguages] = useState([
    { id: 1, name: 'English', proficiency: 'Native' },
    { id: 2, name: 'Spanish', proficiency: 'Intermediate' }
  ]);

  const [achievements, setAchievements] = useState([
    {
      id: 1,
      title: 'Employee of the Year 2022',
      description: 'Recognized for outstanding contributions to product development'
    }
  ]);

  const [selectedTemplate, setSelectedTemplate] = useState<'modern' | 'classic' | 'creative'>('modern');

  const totalSteps = 8;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep((currentStep + 1) as BuilderStep);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((currentStep - 1) as BuilderStep);
    }
  };

  const steps = [
    { number: 1, title: 'Personal Info', icon: User },
    { number: 2, title: 'Education', icon: GraduationCap },
    { number: 3, title: 'Experience', icon: Briefcase },
    { number: 4, title: 'Skills', icon: Code },
    { number: 5, title: 'Projects', icon: Star },
    { number: 6, title: 'Additional', icon: Award },
    { number: 7, title: 'Template', icon: Layout },
    { number: 8, title: 'Preview', icon: Eye }
  ];

  const renderPersonalInfo = () => (
    <div>
      <h2 className="text-[#000000] text-2xl mb-2">Personal Information</h2>
      <p className="text-[#6f6f6f] mb-6">Let's start with your basic information</p>
      
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-[#000000] mb-2 font-medium">Full Name *</label>
            <input
              type="text"
              value={personalInfo.fullName}
              onChange={(e) => setPersonalInfo({...personalInfo, fullName: e.target.value})}
              className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="block text-[#000000] mb-2 font-medium">Email *</label>
            <input
              type="email"
              value={personalInfo.email}
              onChange={(e) => setPersonalInfo({...personalInfo, email: e.target.value})}
              className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
              placeholder="john@example.com"
            />
          </div>
          <div>
            <label className="block text-[#000000] mb-2 font-medium">Phone *</label>
            <input
              type="tel"
              value={personalInfo.phone}
              onChange={(e) => setPersonalInfo({...personalInfo, phone: e.target.value})}
              className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
              placeholder="+1 (555) 000-0000"
            />
          </div>
          <div>
            <label className="block text-[#000000] mb-2 font-medium">Location *</label>
            <input
              type="text"
              value={personalInfo.location}
              onChange={(e) => setPersonalInfo({...personalInfo, location: e.target.value})}
              className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
              placeholder="San Francisco, CA"
            />
          </div>
          <div>
            <label className="block text-[#000000] mb-2 font-medium">LinkedIn</label>
            <input
              type="text"
              value={personalInfo.linkedin}
              onChange={(e) => setPersonalInfo({...personalInfo, linkedin: e.target.value})}
              className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
              placeholder="linkedin.com/in/johndoe"
            />
          </div>
          <div>
            <label className="block text-[#000000] mb-2 font-medium">GitHub</label>
            <input
              type="text"
              value={personalInfo.github}
              onChange={(e) => setPersonalInfo({...personalInfo, github: e.target.value})}
              className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
              placeholder="github.com/johndoe"
            />
          </div>
        </div>
        <div>
          <label className="block text-[#000000] mb-2 font-medium">Portfolio Website</label>
          <input
            type="text"
            value={personalInfo.portfolio}
            onChange={(e) => setPersonalInfo({...personalInfo, portfolio: e.target.value})}
            className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
            placeholder="www.johndoe.com"
          />
        </div>
        <div>
          <label className="block text-[#000000] mb-2 font-medium">Professional Summary *</label>
          <textarea
            value={personalInfo.summary}
            onChange={(e) => setPersonalInfo({...personalInfo, summary: e.target.value})}
            rows={4}
            className="w-full px-4 py-3 bg-white border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all resize-none"
            placeholder="A brief summary highlighting your key skills and experience..."
          />
        </div>
      </div>
    </div>
  );

  const renderEducation = () => (
    <div>
      <h2 className="text-[#000000] text-2xl mb-2">Education</h2>
      <p className="text-[#6f6f6f] mb-6">Add your educational background</p>
      
      <div className="space-y-6">
        {education.map((edu) => (
          <div key={edu.id} className="bg-[#f6f6f6] rounded-xl p-6 border-2 border-[#d3d3d3]">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-[#000000]">{edu.degree}</h3>
              <button className="text-[#6f6f6f] hover:text-red-500 transition-colors">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[#6f6f6f] mb-2 text-sm">Degree *</label>
                <input
                  type="text"
                  value={edu.degree}
                  onChange={(e) => setEducation(education.map(item => item.id === edu.id ? {...item, degree: e.target.value} : item))}
                  className="w-full px-4 py-2 bg-white border-2 border-[#d3d3d3] rounded-lg focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000]"
                  placeholder="Bachelor of Science"
                />
              </div>
              <div>
                <label className="block text-[#6f6f6f] mb-2 text-sm">Institution *</label>
                <input
                  type="text"
                  value={edu.institution}
                  onChange={(e) => setEducation(education.map(item => item.id === edu.id ? {...item, institution: e.target.value} : item))}
                  className="w-full px-4 py-2 bg-white border-2 border-[#d3d3d3] rounded-lg focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000]"
                  placeholder="University Name"
                />
              </div>
              <div>
                <label className="block text-[#6f6f6f] mb-2 text-sm">Location</label>
                <input
                  type="text"
                  value={edu.location}
                  onChange={(e) => setEducation(education.map(item => item.id === edu.id ? {...item, location: e.target.value} : item))}
                  className="w-full px-4 py-2 bg-white border-2 border-[#d3d3d3] rounded-lg focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000]"
                  placeholder="City, State"
                />
              </div>
              <div>
                <label className="block text-[#6f6f6f] mb-2 text-sm">GPA</label>
                <input
                  type="text"
                  value={edu.gpa}
                  onChange={(e) => setEducation(education.map(item => item.id === edu.id ? {...item, gpa: e.target.value} : item))}
                  className="w-full px-4 py-2 bg-white border-2 border-[#d3d3d3] rounded-lg focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000]"
                  placeholder="3.8/4.0"
                />
              </div>
              <div>
                <label className="block text-[#6f6f6f] mb-2 text-sm">Start Date *</label>
                <input
                  type="text"
                  value={edu.startDate}
                  onChange={(e) => setEducation(education.map(item => item.id === edu.id ? {...item, startDate: e.target.value} : item))}
                  className="w-full px-4 py-2 bg-white border-2 border-[#d3d3d3] rounded-lg focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000]"
                  placeholder="2015"
                />
              </div>
              <div>
                <label className="block text-[#6f6f6f] mb-2 text-sm">End Date *</label>
                <input
                  type="text"
                  value={edu.endDate}
                  onChange={(e) => setEducation(education.map(item => item.id === edu.id ? {...item, endDate: e.target.value} : item))}
                  className="w-full px-4 py-2 bg-white border-2 border-[#d3d3d3] rounded-lg focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000]"
                  placeholder="2019 or Present"
                />
              </div>
            </div>
          </div>
        ))}
        <button className="w-full py-4 border-2 border-dashed border-[#023047] text-[#023047] rounded-xl hover:bg-[#023047]/5 transition-all flex items-center justify-center gap-2">
          <Plus className="w-5 h-5" />
          Add Education
        </button>
      </div>
    </div>
  );

  const renderExperience = () => (
    <div>
      <h2 className="text-[#000000] text-2xl mb-2">Work Experience</h2>
      <p className="text-[#6f6f6f] mb-6">Share your professional experience</p>
      
      <div className="space-y-6">
        {experience.map((exp) => (
          <div key={exp.id} className="bg-[#f6f6f6] rounded-xl p-6 border-2 border-[#d3d3d3]">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-[#000000]">{exp.title}</h3>
              <button className="text-[#6f6f6f] hover:text-red-500 transition-colors">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-[#6f6f6f] mb-2 text-sm">Job Title *</label>
                <input
                  type="text"
                  value={exp.title}
                  onChange={(e) => setExperience(experience.map(item => item.id === exp.id ? {...item, title: e.target.value} : item))}
                  className="w-full px-4 py-2 bg-white border-2 border-[#d3d3d3] rounded-lg focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000]"
                  placeholder="Senior Developer"
                />
              </div>
              <div>
                <label className="block text-[#6f6f6f] mb-2 text-sm">Company *</label>
                <input
                  type="text"
                  value={exp.company}
                  onChange={(e) => setExperience(experience.map(item => item.id === exp.id ? {...item, company: e.target.value} : item))}
                  className="w-full px-4 py-2 bg-white border-2 border-[#d3d3d3] rounded-lg focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000]"
                  placeholder="Company Name"
                />
              </div>
              <div>
                <label className="block text-[#6f6f6f] mb-2 text-sm">Location</label>
                <input
                  type="text"
                  value={exp.location}
                  onChange={(e) => setExperience(experience.map(item => item.id === exp.id ? {...item, location: e.target.value} : item))}
                  className="w-full px-4 py-2 bg-white border-2 border-[#d3d3d3] rounded-lg focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000]"
                  placeholder="City, State"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[#6f6f6f] mb-2 text-sm">Start Date *</label>
                  <input
                    type="text"
                    value={exp.startDate}
                    onChange={(e) => setExperience(experience.map(item => item.id === exp.id ? {...item, startDate: e.target.value} : item))}
                    className="w-full px-4 py-2 bg-white border-2 border-[#d3d3d3] rounded-lg focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000]"
                    placeholder="Jan 2021"
                  />
                </div>
                <div>
                  <label className="block text-[#6f6f6f] mb-2 text-sm">End Date *</label>
                  <input
                    type="text"
                    value={exp.endDate}
                    onChange={(e) => setExperience(experience.map(item => item.id === exp.id ? {...item, endDate: e.target.value} : item))}
                    className="w-full px-4 py-2 bg-white border-2 border-[#d3d3d3] rounded-lg focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000]"
                    placeholder="Present"
                  />
                </div>
              </div>
            </div>
            <div>
              <label className="block text-[#6f6f6f] mb-2 text-sm">Description</label>
              <textarea
                value={exp.description}
                onChange={(e) => setExperience(experience.map(item => item.id === exp.id ? {...item, description: e.target.value} : item))}
                rows={3}
                className="w-full px-4 py-2 bg-white border-2 border-[#d3d3d3] rounded-lg focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] resize-none"
                placeholder="Describe your responsibilities and achievements..."
              />
            </div>
          </div>
        ))}
        <button className="w-full py-4 border-2 border-dashed border-[#023047] text-[#023047] rounded-xl hover:bg-[#023047]/5 transition-all flex items-center justify-center gap-2">
          <Plus className="w-5 h-5" />
          Add Experience
        </button>
      </div>
    </div>
  );

  const renderSkills = () => (
    <div>
      <h2 className="text-[#000000] text-2xl mb-2">Skills & Expertise</h2>
      <p className="text-[#6f6f6f] mb-6">Highlight your technical and professional skills</p>
      
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skills.map((skill) => (
            <div key={skill.id} className="bg-[#f6f6f6] rounded-xl p-4 border-2 border-[#d3d3d3] flex items-center justify-between">
              <div className="flex-1 grid grid-cols-2 gap-4">
                <input
                  type="text"
                  value={skill.name}
                  onChange={(e) => setSkills(skills.map(item => item.id === skill.id ? {...item, name: e.target.value} : item))}
                  placeholder="Skill name"
                  className="px-4 py-2 bg-white border-2 border-[#d3d3d3] rounded-lg focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000]"
                />
                <select
                  value={skill.level}
                  onChange={(e) => setSkills(skills.map(item => item.id === skill.id ? {...item, level: e.target.value} : item))}
                  className="px-4 py-2 bg-white border-2 border-[#d3d3d3] rounded-lg focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000]"
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                  <option>Expert</option>
                </select>
              </div>
              <button className="ml-4 text-[#6f6f6f] hover:text-red-500 transition-colors">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
        <button className="w-full py-4 border-2 border-dashed border-[#023047] text-[#023047] rounded-xl hover:bg-[#023047]/5 transition-all flex items-center justify-center gap-2">
          <Plus className="w-5 h-5" />
          Add Skill
        </button>
      </div>
    </div>
  );

  const renderProjects = () => (
    <div>
      <h2 className="text-[#000000] text-2xl mb-2">Projects & Portfolio</h2>
      <p className="text-[#6f6f6f] mb-6">Showcase your best work</p>
      
      <div className="space-y-6">
        {projects.map((project) => (
          <div key={project.id} className="bg-[#f6f6f6] rounded-xl p-6 border-2 border-[#d3d3d3]">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-[#000000]">{project.name}</h3>
              <button className="text-[#6f6f6f] hover:text-red-500 transition-colors">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-[#6f6f6f] mb-2 text-sm">Project Name *</label>
                <input
                  type="text"
                  value={project.name}
                  onChange={(e) => setProjects(projects.map(item => item.id === project.id ? {...item, name: e.target.value} : item))}
                  className="w-full px-4 py-2 bg-white border-2 border-[#d3d3d3] rounded-lg focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000]"
                  placeholder="My Awesome Project"
                />
              </div>
              <div>
                <label className="block text-[#6f6f6f] mb-2 text-sm">Description *</label>
                <textarea
                  value={project.description}
                  onChange={(e) => setProjects(projects.map(item => item.id === project.id ? {...item, description: e.target.value} : item))}
                  rows={3}
                  className="w-full px-4 py-2 bg-white border-2 border-[#d3d3d3] rounded-lg focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] resize-none"
                  placeholder="Describe what you built and the impact..."
                />
              </div>
              <div>
                <label className="block text-[#6f6f6f] mb-2 text-sm">Technologies (comma-separated)</label>
                <input
                  type="text"
                  value={project.technologies.join(', ')}
                  onChange={(e) => setProjects(projects.map(item => item.id === project.id ? {...item, technologies: e.target.value.split(',').map(t => t.trim())} : item))}
                  className="w-full px-4 py-2 bg-white border-2 border-[#d3d3d3] rounded-lg focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000]"
                  placeholder="React, Node.js, MongoDB"
                />
              </div>
              <div>
                <label className="block text-[#6f6f6f] mb-2 text-sm">Project Link</label>
                <input
                  type="text"
                  value={project.link}
                  onChange={(e) => setProjects(projects.map(item => item.id === project.id ? {...item, link: e.target.value} : item))}
                  className="w-full px-4 py-2 bg-white border-2 border-[#d3d3d3] rounded-lg focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000]"
                  placeholder="github.com/username/project"
                />
              </div>
            </div>
          </div>
        ))}
        <button className="w-full py-4 border-2 border-dashed border-[#023047] text-[#023047] rounded-xl hover:bg-[#023047]/5 transition-all flex items-center justify-center gap-2">
          <Plus className="w-5 h-5" />
          Add Project
        </button>
      </div>
    </div>
  );

  const renderAdditional = () => (
    <div>
      <h2 className="text-[#000000] text-2xl mb-2">Additional Information</h2>
      <p className="text-[#6f6f6f] mb-6">Certifications, languages, and achievements</p>
      
      <div className="space-y-8">
        {/* Certifications */}
        <div>
          <h3 className="text-[#000000] mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-[#FFC300]" />
            Certifications
          </h3>
          <div className="space-y-4">
            {certifications.map((cert) => (
              <div key={cert.id} className="bg-[#f6f6f6] rounded-xl p-4 border-2 border-[#d3d3d3]">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="text-[#000000] text-sm">{cert.name}</h4>
                  <button className="text-[#6f6f6f] hover:text-red-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={cert.name}
                    onChange={(e) => setCertifications(certifications.map(item => item.id === cert.id ? {...item, name: e.target.value} : item))}
                    className="px-3 py-2 bg-white border-2 border-[#d3d3d3] rounded-lg focus:outline-none focus:border-[#FFC300] text-[#000000] text-sm"
                    placeholder="Certification Name"
                  />
                  <input
                    type="text"
                    value={cert.issuer}
                    onChange={(e) => setCertifications(certifications.map(item => item.id === cert.id ? {...item, issuer: e.target.value} : item))}
                    className="px-3 py-2 bg-white border-2 border-[#d3d3d3] rounded-lg focus:outline-none focus:border-[#FFC300] text-[#000000] text-sm"
                    placeholder="Issuing Organization"
                  />
                </div>
              </div>
            ))}
            <button className="w-full py-3 border-2 border-dashed border-[#023047]/50 text-[#023047] rounded-lg hover:bg-[#023047]/5 transition-all flex items-center justify-center gap-2 text-sm">
              <Plus className="w-4 h-4" />
              Add Certification
            </button>
          </div>
        </div>

        {/* Languages */}
        <div>
          <h3 className="text-[#000000] mb-4 flex items-center gap-2">
            <Globe className="w-5 h-5 text-[#FFC300]" />
            Languages
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {languages.map((lang) => (
              <div key={lang.id} className="bg-[#f6f6f6] rounded-xl p-3 border-2 border-[#d3d3d3] flex items-center justify-between">
                <div className="flex-1 grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={lang.name}
                    onChange={(e) => setLanguages(languages.map(item => item.id === lang.id ? {...item, name: e.target.value} : item))}
                    placeholder="Language"
                    className="px-3 py-2 bg-white border-2 border-[#d3d3d3] rounded-lg focus:outline-none focus:border-[#FFC300] text-[#000000] text-sm"
                  />
                  <select
                    value={lang.proficiency}
                    onChange={(e) => setLanguages(languages.map(item => item.id === lang.id ? {...item, proficiency: e.target.value} : item))}
                    className="px-3 py-2 bg-white border-2 border-[#d3d3d3] rounded-lg focus:outline-none focus:border-[#FFC300] text-[#000000] text-sm"
                  >
                    <option>Basic</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                    <option>Native</option>
                  </select>
                </div>
                <button className="ml-3 text-[#6f6f6f] hover:text-red-500 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
          <button className="w-full py-3 border-2 border-dashed border-[#023047]/50 text-[#023047] rounded-lg hover:bg-[#023047]/5 transition-all flex items-center justify-center gap-2 text-sm mt-3">
            <Plus className="w-4 h-4" />
            Add Language
          </button>
        </div>

        {/* Achievements */}
        <div>
          <h3 className="text-[#000000] mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-[#FFC300]" />
            Achievements & Awards
          </h3>
          <div className="space-y-4">
            {achievements.map((achievement) => (
              <div key={achievement.id} className="bg-[#f6f6f6] rounded-xl p-4 border-2 border-[#d3d3d3]">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="text-[#000000] text-sm">{achievement.title}</h4>
                  <button className="text-[#6f6f6f] hover:text-red-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <input
                  type="text"
                  value={achievement.title}
                  onChange={(e) => setAchievements(achievements.map(item => item.id === achievement.id ? {...item, title: e.target.value} : item))}
                  className="w-full px-3 py-2 bg-white border-2 border-[#d3d3d3] rounded-lg focus:outline-none focus:border-[#FFC300] text-[#000000] text-sm mb-2"
                  placeholder="Achievement Title"
                />
                <textarea
                  value={achievement.description}
                  onChange={(e) => setAchievements(achievements.map(item => item.id === achievement.id ? {...item, description: e.target.value} : item))}
                  rows={2}
                  className="w-full px-3 py-2 bg-white border-2 border-[#d3d3d3] rounded-lg focus:outline-none focus:border-[#FFC300] text-[#000000] text-sm resize-none"
                  placeholder="Description"
                />
              </div>
            ))}
            <button className="w-full py-3 border-2 border-dashed border-[#023047]/50 text-[#023047] rounded-lg hover:bg-[#023047]/5 transition-all flex items-center justify-center gap-2 text-sm">
              <Plus className="w-4 h-4" />
              Add Achievement
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTemplates = () => (
    <div>
      <h2 className="text-[#000000] text-2xl mb-2">Choose Your Template</h2>
      <p className="text-[#6f6f6f] mb-6">Select a template that best represents your professional style</p>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Modern Template */}
        <div
          onClick={() => setSelectedTemplate('modern')}
          className={`cursor-pointer rounded-2xl p-4 border-2 transition-all ${
            selectedTemplate === 'modern'
              ? 'border-[#FFC300] bg-gradient-to-br from-[#FFC300]/10 to-[#ffdd57]/10 shadow-xl shadow-[#FFC300]/20'
              : 'border-[#d3d3d3] bg-white hover:border-[#FFC300]/50'
          }`}
        >
          {/* Template Preview */}
          <div className="bg-white border border-[#d3d3d3] rounded-lg h-80 mb-4 p-4 overflow-hidden">
            {/* Modern template design */}
            <div className="space-y-2">
              {/* Header with accent */}
              <div className="bg-gradient-to-r from-[#023047] to-[#034563] text-white p-3 rounded-lg">
                <div className="h-3 bg-white/90 rounded w-2/3 mb-1"></div>
                <div className="h-2 bg-white/70 rounded w-1/2"></div>
              </div>
              
              {/* Two column layout */}
              <div className="grid grid-cols-3 gap-2 mt-3">
                {/* Left sidebar */}
                <div className="space-y-2">
                  <div className="bg-[#023047]/10 p-2 rounded">
                    <div className="h-2 bg-[#023047]/40 rounded w-full mb-1"></div>
                    <div className="h-1.5 bg-[#6f6f6f]/30 rounded w-3/4 mb-1"></div>
                    <div className="h-1.5 bg-[#6f6f6f]/30 rounded w-full"></div>
                  </div>
                  <div className="bg-[#023047]/10 p-2 rounded">
                    <div className="h-2 bg-[#023047]/40 rounded w-full mb-1"></div>
                    <div className="h-1.5 bg-[#6f6f6f]/30 rounded w-2/3"></div>
                  </div>
                </div>
                
                {/* Right content */}
                <div className="col-span-2 space-y-2">
                  <div>
                    <div className="h-2 bg-[#FFC300] rounded w-1/3 mb-2"></div>
                    <div className="h-1.5 bg-[#6f6f6f]/30 rounded w-full mb-1"></div>
                    <div className="h-1.5 bg-[#6f6f6f]/30 rounded w-full mb-1"></div>
                    <div className="h-1.5 bg-[#6f6f6f]/30 rounded w-4/5"></div>
                  </div>
                  <div>
                    <div className="h-2 bg-[#FFC300] rounded w-1/3 mb-2"></div>
                    <div className="h-1.5 bg-[#6f6f6f]/30 rounded w-full mb-1"></div>
                    <div className="h-1.5 bg-[#6f6f6f]/30 rounded w-3/4"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <h4 className="text-[#000000] mb-2">Modern Professional</h4>
          <p className="text-[#6f6f6f] text-sm mb-3">Two-column layout with bold accents</p>
          
          {selectedTemplate === 'modern' && (
            <div className="flex items-center gap-2 text-[#FFC300]">
              <CheckCircle className="w-4 h-4" />
              <span className="text-sm">Selected</span>
            </div>
          )}
        </div>

        {/* Classic Template */}
        <div
          onClick={() => setSelectedTemplate('classic')}
          className={`cursor-pointer rounded-2xl p-4 border-2 transition-all ${
            selectedTemplate === 'classic'
              ? 'border-[#FFC300] bg-gradient-to-br from-[#FFC300]/10 to-[#ffdd57]/10 shadow-xl shadow-[#FFC300]/20'
              : 'border-[#d3d3d3] bg-white hover:border-[#FFC300]/50'
          }`}
        >
          {/* Template Preview */}
          <div className="bg-white border border-[#d3d3d3] rounded-lg h-80 mb-4 p-4 overflow-hidden">
            {/* Classic template design */}
            <div className="space-y-3">
              {/* Centered header */}
              <div className="text-center border-b-2 border-[#000000] pb-2">
                <div className="h-3 bg-[#000000] rounded w-1/2 mx-auto mb-1"></div>
                <div className="h-1.5 bg-[#6f6f6f]/40 rounded w-2/3 mx-auto mb-1"></div>
                <div className="h-1.5 bg-[#6f6f6f]/40 rounded w-1/2 mx-auto"></div>
              </div>
              
              {/* Single column content */}
              <div className="space-y-3">
                <div>
                  <div className="h-2 bg-[#000000] rounded w-1/4 mb-2 border-b border-[#6f6f6f]/30 pb-1"></div>
                  <div className="h-1.5 bg-[#6f6f6f]/30 rounded w-full mb-1"></div>
                  <div className="h-1.5 bg-[#6f6f6f]/30 rounded w-full mb-1"></div>
                  <div className="h-1.5 bg-[#6f6f6f]/30 rounded w-4/5"></div>
                </div>
                
                <div>
                  <div className="h-2 bg-[#000000] rounded w-1/4 mb-2 border-b border-[#6f6f6f]/30 pb-1"></div>
                  <div className="space-y-2">
                    <div>
                      <div className="flex justify-between mb-1">
                        <div className="h-1.5 bg-[#6f6f6f]/40 rounded w-1/3"></div>
                        <div className="h-1.5 bg-[#6f6f6f]/30 rounded w-1/4"></div>
                      </div>
                      <div className="h-1.5 bg-[#6f6f6f]/30 rounded w-2/3 mb-1"></div>
                      <div className="h-1.5 bg-[#6f6f6f]/20 rounded w-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <h4 className="text-[#000000] mb-2">Classic Professional</h4>
          <p className="text-[#6f6f6f] text-sm mb-3">Traditional single-column format</p>
          
          {selectedTemplate === 'classic' && (
            <div className="flex items-center gap-2 text-[#FFC300]">
              <CheckCircle className="w-4 h-4" />
              <span className="text-sm">Selected</span>
            </div>
          )}
        </div>

        {/* Creative Template */}
        <div
          onClick={() => setSelectedTemplate('creative')}
          className={`cursor-pointer rounded-2xl p-4 border-2 transition-all ${
            selectedTemplate === 'creative'
              ? 'border-[#FFC300] bg-gradient-to-br from-[#FFC300]/10 to-[#ffdd57]/10 shadow-xl shadow-[#FFC300]/20'
              : 'border-[#d3d3d3] bg-white hover:border-[#FFC300]/50'
          }`}
        >
          {/* Template Preview */}
          <div className="bg-white border border-[#d3d3d3] rounded-lg h-80 mb-4 p-4 overflow-hidden">
            {/* Creative template design */}
            <div className="space-y-2">
              {/* Asymmetric header */}
              <div className="flex items-start gap-2">
                <div className="w-12 h-12 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-full flex-shrink-0"></div>
                <div className="flex-1">
                  <div className="h-3 bg-gradient-to-r from-[#000000] to-[#6f6f6f] rounded w-3/4 mb-1"></div>
                  <div className="h-1.5 bg-[#6f6f6f]/40 rounded w-1/2"></div>
                </div>
              </div>
              
              {/* Creative grid layout */}
              <div className="grid grid-cols-5 gap-2 mt-3">
                {/* Left sidebar with color accent */}
                <div className="col-span-2 space-y-2">
                  <div className="bg-gradient-to-br from-[#FFC300]/20 to-[#ffdd57]/20 p-2 rounded-lg border-l-4 border-[#FFC300]">
                    <div className="h-1.5 bg-[#023047]/60 rounded w-full mb-1"></div>
                    <div className="h-1.5 bg-[#6f6f6f]/30 rounded w-3/4 mb-1"></div>
                    <div className="h-1.5 bg-[#6f6f6f]/30 rounded w-full"></div>
                  </div>
                  
                  <div className="space-y-1">
                    <div className="flex items-center gap-1">
                      <div className="h-1 bg-[#FFC300] rounded w-4/5"></div>
                      <div className="h-1 bg-[#d3d3d3] rounded w-1/5"></div>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="h-1 bg-[#FFC300] rounded w-3/5"></div>
                      <div className="h-1 bg-[#d3d3d3] rounded w-2/5"></div>
                    </div>
                  </div>
                </div>
                
                {/* Right content */}
                <div className="col-span-3 space-y-2">
                  <div className="border-l-2 border-[#FFC300] pl-2">
                    <div className="h-2 bg-[#023047] rounded w-2/5 mb-1"></div>
                    <div className="h-1.5 bg-[#6f6f6f]/30 rounded w-full mb-1"></div>
                    <div className="h-1.5 bg-[#6f6f6f]/30 rounded w-full mb-1"></div>
                    <div className="h-1.5 bg-[#6f6f6f]/30 rounded w-4/5"></div>
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    <div className="h-1.5 bg-[#FFC300]/30 rounded w-1/6 border border-[#FFC300]/50"></div>
                    <div className="h-1.5 bg-[#023047]/20 rounded w-1/5 border border-[#023047]/50"></div>
                    <div className="h-1.5 bg-[#FFC300]/30 rounded w-1/4 border border-[#FFC300]/50"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <h4 className="text-[#000000] mb-2">Creative Portfolio</h4>
          <p className="text-[#6f6f6f] text-sm mb-3">Eye-catching design with visuals</p>
          
          {selectedTemplate === 'creative' && (
            <div className="flex items-center gap-2 text-[#FFC300]">
              <CheckCircle className="w-4 h-4" />
              <span className="text-sm">Selected</span>
            </div>
          )}
        </div>
      </div>

      {/* AI Info */}
      <div className="mt-6 bg-gradient-to-r from-[#023047]/5 to-[#FFC300]/5 rounded-2xl p-6 border border-[#d3d3d3]/30">
        <div className="flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-[#FFC300] flex-shrink-0 mt-1" />
          <div>
            <h4 className="text-[#000000] mb-2">AI-Powered Optimization</h4>
            <p className="text-[#6f6f6f] text-sm">All templates are ATS-friendly and optimized for maximum readability by both humans and applicant tracking systems.</p>
          </div>
        </div>
      </div>

      {/* Customize Resume Button */}
      <div className="mt-6 flex justify-center">
        <button
          onClick={() => navigateTo('resume-editor')}
          className="px-8 py-4 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] rounded-xl hover:shadow-lg hover:shadow-[#FFC300]/30 transition-all flex items-center gap-3 font-medium transform hover:scale-105"
        >
          <Palette className="w-5 h-5" />
          <span>Customize Colors & Fonts</span>
          <Sparkles className="w-4 h-4 animate-pulse" />
        </button>
      </div>
    </div>
  );

  const renderPreview = () => (
    <div>
      <h2 className="text-[#000000] text-2xl mb-2">Preview Your Resume</h2>
      <p className="text-[#6f6f6f] mb-6">Review and download your professional resume</p>
      
      <div className="space-y-6">
        <div className="bg-white rounded-2xl p-8 shadow-2xl border-2 border-[#d3d3d3]">
          {/* Resume Preview */}
          <div className="max-w-4xl mx-auto bg-white border-2 border-[#d3d3d3] p-12 rounded-xl">
            {/* Header */}
            <div className="text-center mb-8 pb-6 border-b-2 border-[#023047]">
              <h1 className="text-[#000000] text-3xl mb-2">{personalInfo.fullName}</h1>
              <div className="flex flex-wrap justify-center gap-3 text-sm text-[#6f6f6f]">
                <span>{personalInfo.email}</span>
                <span>•</span>
                <span>{personalInfo.phone}</span>
                <span>•</span>
                <span>{personalInfo.location}</span>
              </div>
              <div className="flex flex-wrap justify-center gap-3 text-sm text-[#023047] mt-2">
                <span>{personalInfo.linkedin}</span>
                <span>•</span>
                <span>{personalInfo.github}</span>
              </div>
            </div>

            {/* Summary */}
            <div className="mb-6">
              <h2 className="text-[#023047] text-xl mb-3 border-b border-[#d3d3d3] pb-2">Professional Summary</h2>
              <p className="text-[#6f6f6f]">{personalInfo.summary}</p>
            </div>

            {/* Experience */}
            <div className="mb-6">
              <h2 className="text-[#023047] text-xl mb-3 border-b border-[#d3d3d3] pb-2">Experience</h2>
              {experience.map((exp) => (
                <div key={exp.id} className="mb-4">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-[#000000]">{exp.title}</h3>
                    <span className="text-[#6f6f6f] text-sm">{exp.startDate} - {exp.endDate}</span>
                  </div>
                  <p className="text-[#6f6f6f] text-sm mb-2">{exp.company} • {exp.location}</p>
                  <p className="text-[#6f6f6f] text-sm">{exp.description}</p>
                </div>
              ))}
            </div>

            {/* Education */}
            <div className="mb-6">
              <h2 className="text-[#023047] text-xl mb-3 border-b border-[#d3d3d3] pb-2">Education</h2>
              {education.map((edu) => (
                <div key={edu.id} className="mb-4">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-[#000000]">{edu.degree}</h3>
                    <span className="text-[#6f6f6f] text-sm">{edu.startDate} - {edu.endDate}</span>
                  </div>
                  <p className="text-[#6f6f6f] text-sm">{edu.institution} • {edu.location}</p>
                  <p className="text-[#6f6f6f] text-sm">GPA: {edu.gpa}</p>
                </div>
              ))}
            </div>

            {/* Skills */}
            <div className="mb-6">
              <h2 className="text-[#023047] text-xl mb-3 border-b border-[#d3d3d3] pb-2">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span key={skill.id} className="px-3 py-1 bg-[#f6f6f6] text-[#000000] text-sm rounded-lg border border-[#d3d3d3]">
                    {skill.name} ({skill.level})
                  </span>
                ))}
              </div>
            </div>

            {/* Projects */}
            {projects.length > 0 && (
              <div className="mb-6">
                <h2 className="text-[#023047] text-xl mb-3 border-b border-[#d3d3d3] pb-2">Projects</h2>
                {projects.map((project) => (
                  <div key={project.id} className="mb-4">
                    <h3 className="text-[#000000] mb-1">{project.name}</h3>
                    <p className="text-[#6f6f6f] text-sm mb-2">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-1">
                      {project.technologies.map((tech, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-[#023047]/10 text-[#023047] text-xs rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <p className="text-[#023047] text-sm">{project.link}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
          <button 
            onClick={() => navigateTo('resume-editor')}
            className="px-8 py-3 bg-white border-2 border-[#023047] text-[#023047] rounded-xl hover:bg-[#023047] hover:text-white transition-all flex items-center gap-2 font-medium transform hover:scale-105"
          >
            <Edit className="w-5 h-5" />
            Edit Resume
          </button>
          <button className="px-8 py-3 bg-gradient-to-r from-[#023047] to-[#034563] text-white rounded-xl hover:shadow-lg hover:shadow-[#023047]/30 transition-all flex items-center gap-2">
            <Eye className="w-5 h-5" />
            Full Preview
          </button>
          <button className="px-8 py-3 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] rounded-xl hover:shadow-lg hover:shadow-[#FFC300]/30 transition-all flex items-center gap-2 font-medium">
            <Download className="w-5 h-5" />
            Download PDF
          </button>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (currentStep) {
      case 1:
        return renderPersonalInfo();
      case 2:
        return renderEducation();
      case 3:
        return renderExperience();
      case 4:
        return renderSkills();
      case 5:
        return renderProjects();
      case 6:
        return renderAdditional();
      case 7:
        return renderTemplates();
      case 8:
        return renderPreview();
      default:
        return renderPersonalInfo();
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f6f6f6] to-[#ffffff]">
      <Sidebar currentScreen="resume-builder" navigateTo={navigateTo} />
      
      <main className="flex-1 overflow-x-hidden">
        <TopBar navigateTo={navigateTo} />
        
        <div className="pt-20 px-4 sm:px-6 lg:px-8 pb-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <h1 className="text-[#000000] text-2xl sm:text-3xl lg:text-4xl">Resume Builder</h1>
                  <Sparkles className="w-6 h-6 text-[#FFC300] animate-pulse" />
                </div>
                <p className="text-[#6f6f6f]">Create a professional resume in {totalSteps} easy steps</p>
              </div>
              <button
                onClick={() => navigateTo('saved-resumes')}
                className="px-6 py-3 bg-white border-2 border-[#023047] text-[#023047] rounded-xl hover:bg-[#023047] hover:text-white transition-all flex items-center gap-2 font-medium"
              >
                <FileText className="w-5 h-5" />
                <span className="hidden sm:inline">My Resumes</span>
              </button>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="mb-8 bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
            {/* Percentage Display */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <h3 className="text-[#000000]">Resume Building Progress</h3>
                  <Sparkles className="w-4 h-4 text-[#FFC300]" />
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-3xl ${Math.round(((currentStep - 1) / totalSteps) * 100) === 100 ? 'text-[#FFC300]' : 'text-[#023047]'}`}>
                    {Math.round(((currentStep - 1) / totalSteps) * 100)}%
                  </span>
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="relative h-3 bg-[#f6f6f6] rounded-full overflow-hidden border border-[#d3d3d3]">
                <div
                  className={`absolute inset-y-0 left-0 rounded-full transition-all duration-500 ${
                    Math.round(((currentStep - 1) / totalSteps) * 100) === 100
                      ? 'bg-gradient-to-r from-[#FFC300] to-[#ffdd57]' 
                      : 'bg-gradient-to-r from-[#023047] to-[#034563]'
                  }`}
                  style={{ width: `${Math.round(((currentStep - 1) / totalSteps) * 100)}%` }}
                >
                  {Math.round(((currentStep - 1) / totalSteps) * 100) > 10 && (
                    <div className="absolute inset-0 flex items-center justify-end pr-2">
                      {Math.round(((currentStep - 1) / totalSteps) * 100) === 100 && (
                        <Sparkles className="w-3 h-3 text-white animate-pulse" />
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Status Message */}
              {Math.round(((currentStep - 1) / totalSteps) * 100) === 100 ? (
                <div className="mt-3 p-3 bg-gradient-to-r from-[#FFC300]/20 to-[#ffdd57]/20 border border-[#FFC300] rounded-lg">
                  <div className="flex items-center gap-2 text-[#000000]">
                    <Sparkles className="w-4 h-4 text-[#FFC300]" />
                    <span className="text-sm">Congratulations! Your resume is complete and ready to download!</span>
                  </div>
                </div>
              ) : (
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-[#6f6f6f]">
                    Step {currentStep} of {totalSteps}: {steps[currentStep - 1].title}
                  </span>
                  <span className="text-[#023047]">
                    {totalSteps - currentStep} step{totalSteps - currentStep !== 1 ? 's' : ''} remaining
                  </span>
                </div>
              )}
            </div>

            {/* Step Icons */}
            <div className="flex items-center justify-between overflow-x-auto">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isActive = currentStep === step.number;
                const isCompleted = currentStep > step.number;
                
                return (
                  <div key={step.number} className="flex items-center flex-1 min-w-0">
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
                      <span className={`text-xs mt-2 text-center hidden sm:block whitespace-nowrap ${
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
            {renderContent()}
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <button
              onClick={handleBack}
              disabled={currentStep === 1}
              className={`px-6 py-3 rounded-xl transition-all flex items-center gap-2 ${
                currentStep === 1
                  ? 'bg-[#d3d3d3]/30 text-[#6f6f6f] cursor-not-allowed'
                  : 'bg-white border-2 border-[#023047] text-[#023047] hover:bg-[#023047] hover:text-white'
              }`}
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">Previous</span>
            </button>

            <div className="flex items-center gap-2 text-[#6f6f6f]">
              <span className="text-sm">Step {currentStep} of {totalSteps}</span>
            </div>

            <div className="flex items-center gap-3">
              {currentStep < totalSteps ? (
                <button
                  onClick={handleNext}
                  className="px-6 py-3 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] rounded-xl hover:shadow-lg hover:shadow-[#FFC300]/30 transition-all flex items-center gap-2 font-medium"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <>
                  <button
                    onClick={() => navigateTo('resume-editor')}
                    className="px-6 py-3 bg-white border-2 border-[#FFC300] text-[#FFC300] rounded-xl hover:bg-[#FFC300] hover:text-[#000000] transition-all flex items-center gap-2 font-medium transform hover:scale-105"
                  >
                    <Palette className="w-5 h-5" />
                    <span className="hidden sm:inline">Customize</span>
                  </button>
                  <button
                    onClick={() => alert('Resume saved and ready to download!')}
                    className="px-6 py-3 bg-gradient-to-r from-[#023047] to-[#034563] text-white rounded-xl hover:shadow-lg hover:shadow-[#023047]/30 transition-all flex items-center gap-2 font-medium"
                  >
                    <Save className="w-5 h-5" />
                    <span className="hidden sm:inline">Save Resume</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
