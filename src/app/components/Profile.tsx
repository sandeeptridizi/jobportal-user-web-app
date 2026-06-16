import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Screen } from '../App';
import { User, Mail, Phone, MapPin, Briefcase, Calendar, Edit2, Upload, Sparkles, Award, TrendingUp } from 'lucide-react';
import { useState } from 'react';

interface ProfileProps {
  navigateTo: (screen: Screen) => void;
}

export function Profile({ navigateTo }: ProfileProps) {
  const [isEditing, setIsEditing] = useState(false);

  const userProfile = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    title: 'Senior Frontend Developer',
    experience: '5+ years',
    profileStrength: 92,
    bio: 'Passionate frontend developer with expertise in React, TypeScript, and modern web technologies. Love building user-friendly interfaces and solving complex problems.',
    skills: ['React', 'TypeScript', 'JavaScript', 'Node.js', 'CSS', 'HTML', 'Git', 'AWS'],
    education: [
      {
        degree: 'Bachelor of Science in Computer Science',
        school: 'University of California',
        year: '2015 - 2019'
      }
    ],
    workExperience: [
      {
        title: 'Senior Frontend Developer',
        company: 'TechCorp Inc.',
        period: '2021 - Present',
        description: 'Leading frontend development for enterprise applications'
      },
      {
        title: 'Frontend Developer',
        company: 'StartupXYZ',
        period: '2019 - 2021',
        description: 'Built and maintained web applications using React'
      }
    ]
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f6f6f6] to-[#ffffff]">
      <Sidebar currentScreen="profile" navigateTo={navigateTo} />
      
      <main className="flex-1 overflow-x-hidden">
        <TopBar navigateTo={navigateTo} />
        
        <div className="pt-20 px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h1 className="text-[#000000] text-2xl sm:text-3xl lg:text-4xl">Profile</h1>
              <Sparkles className="w-6 h-6 text-[#FFC300] animate-pulse" />
            </div>
            <p className="text-[#6f6f6f]">Manage your AI-powered professional profile</p>
          </div>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#023047] to-[#034563] text-[#f6f6f6] rounded-xl hover:shadow-lg transition-all transform hover:scale-105 font-medium"
          >
            <Edit2 className="w-5 h-5" />
            {isEditing ? 'Save Changes' : 'Edit Profile'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30 sticky top-8">
              <div className="text-center mb-6">
                <div className="w-32 h-32 bg-gradient-to-br from-[#023047] to-[#034563] rounded-2xl flex items-center justify-center mx-auto mb-4 relative shadow-2xl">
                  <User className="w-16 h-16 text-[#FFC300]" />
                  {isEditing && (
                    <button className="absolute bottom-0 right-0 w-10 h-10 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center shadow-lg transform hover:scale-110 transition-all">
                      <Upload className="w-5 h-5 text-[#023047]" />
                    </button>
                  )}
                </div>
                <h2 className="text-[#000000] mb-1">{userProfile.name}</h2>
                <p className="text-[#6f6f6f] mb-4">{userProfile.title}</p>
                
                {/* Profile Strength */}
                <div className="mb-4 p-4 bg-gradient-to-r from-[#FFC300]/10 to-[#ffdd57]/10 rounded-xl border border-[#FFC300]/20">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-[#FFC300]" />
                      <span className="text-[#000000] text-sm font-medium">Profile Strength</span>
                    </div>
                    <span className="text-[#023047] font-medium">{userProfile.profileStrength}%</span>
                  </div>
                  <div className="h-2 bg-[#d3d3d3]/30 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#FFC300] to-[#ffdd57] rounded-full animate-pulse"
                      style={{ width: `${userProfile.profileStrength}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="space-y-3 border-t border-[#d3d3d3]/30 pt-4">
                <div className="flex items-center gap-3 text-[#6f6f6f] p-3 bg-[#f6f6f6] rounded-xl">
                  <Mail className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm truncate">{userProfile.email}</span>
                </div>
                <div className="flex items-center gap-3 text-[#6f6f6f] p-3 bg-[#f6f6f6] rounded-xl">
                  <Phone className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm">{userProfile.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-[#6f6f6f] p-3 bg-[#f6f6f6] rounded-xl">
                  <MapPin className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm">{userProfile.location}</span>
                </div>
                <div className="flex items-center gap-3 text-[#6f6f6f] p-3 bg-[#f6f6f6] rounded-xl">
                  <Briefcase className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm">{userProfile.experience}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* About Me */}
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
              <div className="flex items-center gap-2 mb-4">
                <h3 className="text-[#000000]">About Me</h3>
                <Sparkles className="w-4 h-4 text-[#FFC300]" />
              </div>
              {isEditing ? (
                <textarea
                  defaultValue={userProfile.bio}
                  className="w-full px-4 py-3 bg-[#f6f6f6] border-2 border-[#d3d3d3] rounded-xl focus:outline-none focus:border-[#FFC300] focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all"
                  rows={4}
                />
              ) : (
                <p className="text-[#6f6f6f]">{userProfile.bio}</p>
              )}
            </div>

            {/* Skills */}
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-[#FFC300]" />
                <h3 className="text-[#000000]">Skills & Expertise</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {userProfile.skills.map((skill, index) => (
                  <span 
                    key={index}
                    className="px-4 py-2 bg-gradient-to-r from-[#023047] to-[#034563] text-[#f6f6f6] rounded-xl shadow-lg transform hover:scale-105 transition-all"
                  >
                    {skill}
                  </span>
                ))}
                {isEditing && (
                  <button className="px-4 py-2 border-2 border-dashed border-[#FFC300] text-[#FFC300] rounded-xl hover:bg-[#FFC300]/10 transition-all">
                    + Add Skill
                  </button>
                )}
              </div>
            </div>

            {/* Work Experience */}
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
              <div className="flex items-center gap-2 mb-4">
                <Briefcase className="w-5 h-5 text-[#FFC300]" />
                <h3 className="text-[#000000]">Work Experience</h3>
              </div>
              <div className="space-y-6">
                {userProfile.workExperience.map((exp, index) => (
                  <div key={index} className="pb-6 border-b border-[#d3d3d3]/30 last:border-0 last:pb-0">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                        <Briefcase className="w-6 h-6 text-[#023047]" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-[#000000] mb-1">{exp.title}</h4>
                        <p className="text-[#6f6f6f] mb-2">{exp.company}</p>
                        <div className="flex items-center gap-2 text-[#6f6f6f] text-sm mb-2">
                          <Calendar className="w-4 h-4" />
                          <span>{exp.period}</span>
                        </div>
                        <p className="text-[#6f6f6f] text-sm">{exp.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-[#d3d3d3]/30">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-[#FFC300]" />
                <h3 className="text-[#000000]">Education</h3>
              </div>
              <div className="space-y-4">
                {userProfile.education.map((edu, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#023047] to-[#034563] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                      <Award className="w-6 h-6 text-[#FFC300]" />
                    </div>
                    <div>
                      <h4 className="text-[#000000] mb-1">{edu.degree}</h4>
                      <p className="text-[#6f6f6f] mb-1">{edu.school}</p>
                      <div className="flex items-center gap-2 text-[#6f6f6f] text-sm">
                        <Calendar className="w-4 h-4" />
                        <span>{edu.year}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          </div>
        </div>
      </main>
    </div>
  );
}
