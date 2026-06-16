import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Screen } from '../App';
import { Building2, MapPin, Users, Briefcase, Sparkles, TrendingUp, Award, Crown, Rocket, Zap, Filter, Star, ArrowUp, Flame } from 'lucide-react';
import { useState } from 'react';

interface AppliedCompaniesProps {
  navigateTo: (screen: Screen) => void;
}

type CompanyTier = 'elite' | 'enterprise' | 'growth' | 'startup';

interface Company {
  id: string;
  name: string;
  location: string;
  industry: string;
  employees: string;
  applications: number;
  positions: string[];
  matchScore: number;
  tier: CompanyTier;
  funding?: string;
  valuation?: string;
  growthRate?: string;
}

export function AppliedCompanies({ navigateTo }: AppliedCompaniesProps) {
  const [selectedTier, setSelectedTier] = useState<CompanyTier | 'all'>('all');

  const companies: Company[] = [
    {
      id: '1',
      name: 'Google',
      location: 'Mountain View, CA',
      industry: 'Technology',
      employees: '100,000+',
      applications: 4,
      positions: ['Senior Software Engineer', 'Product Manager', 'UX Designer', 'Tech Lead'],
      matchScore: 95,
      tier: 'elite',
      valuation: '$1.5T',
      growthRate: '+18%'
    },
    {
      id: '2',
      name: 'Microsoft',
      location: 'Redmond, WA',
      industry: 'Technology',
      employees: '200,000+',
      applications: 3,
      positions: ['Cloud Architect', 'Software Engineer', 'AI/ML Engineer'],
      matchScore: 93,
      tier: 'elite',
      valuation: '$2.8T',
      growthRate: '+22%'
    },
    {
      id: '3',
      name: 'Salesforce',
      location: 'San Francisco, CA',
      industry: 'Cloud Software',
      employees: '50,000+',
      applications: 2,
      positions: ['Backend Developer', 'Solutions Architect'],
      matchScore: 88,
      tier: 'enterprise',
      valuation: '$200B',
      growthRate: '+26%'
    },
    {
      id: '4',
      name: 'Adobe',
      location: 'San Jose, CA',
      industry: 'Creative Software',
      employees: '25,000+',
      applications: 2,
      positions: ['UX/UI Designer', 'Product Designer'],
      matchScore: 90,
      tier: 'enterprise',
      valuation: '$180B',
      growthRate: '+24%'
    },
    {
      id: '5',
      name: 'Stripe',
      location: 'San Francisco, CA',
      industry: 'Fintech',
      employees: '8,000+',
      applications: 3,
      positions: ['Full Stack Engineer', 'Backend Developer', 'DevOps Engineer'],
      matchScore: 92,
      tier: 'growth',
      funding: 'Series H',
      valuation: '$95B',
      growthRate: '+145%'
    },
    {
      id: '6',
      name: 'Notion',
      location: 'San Francisco, CA',
      industry: 'Productivity Software',
      employees: '500+',
      applications: 2,
      positions: ['Frontend Engineer', 'Product Manager'],
      matchScore: 89,
      tier: 'growth',
      funding: 'Series C',
      valuation: '$10B',
      growthRate: '+200%'
    },
    {
      id: '7',
      name: 'DataFlow AI',
      location: 'Seattle, WA',
      industry: 'Data Analytics',
      employees: '150+',
      applications: 2,
      positions: ['Data Scientist', 'ML Engineer'],
      matchScore: 85,
      tier: 'startup',
      funding: 'Series B',
      valuation: '$500M',
      growthRate: '+320%'
    },
    {
      id: '8',
      name: 'CloudTech Innovations',
      location: 'Austin, TX',
      industry: 'Cloud Services',
      employees: '80+',
      applications: 1,
      positions: ['Cloud Architect'],
      matchScore: 82,
      tier: 'startup',
      funding: 'Series A',
      valuation: '$150M',
      growthRate: '+450%'
    }
  ];

  const tierInfo = {
    elite: {
      name: 'Elite Tier',
      icon: Crown,
      color: 'from-[#FFC300] to-[#ffdd57]',
      textColor: 'text-[#000000]',
      borderColor: 'border-[#FFC300]',
      bgColor: 'bg-gradient-to-br from-[#FFC300]/20 to-[#ffdd57]/20',
      description: 'Fortune 500 & Tech Giants',
      badge: '👑'
    },
    enterprise: {
      name: 'Enterprise Tier',
      icon: Building2,
      color: 'from-[#023047] to-[#034563]',
      textColor: 'text-[#f6f6f6]',
      borderColor: 'border-[#023047]',
      bgColor: 'bg-gradient-to-br from-[#023047]/20 to-[#034563]/20',
      description: 'Established Industry Leaders',
      badge: '⭐'
    },
    growth: {
      name: 'Growth Tier',
      icon: Rocket,
      color: 'from-[#6f6f6f] to-[#000000]',
      textColor: 'text-[#f6f6f6]',
      borderColor: 'border-[#6f6f6f]',
      bgColor: 'bg-gradient-to-br from-[#6f6f6f]/20 to-[#000000]/20',
      description: 'High-Growth Scale-ups',
      badge: '🚀'
    },
    startup: {
      name: 'Startup Tier',
      icon: Zap,
      color: 'from-[#d3d3d3] to-[#f6f6f6]',
      textColor: 'text-[#000000]',
      borderColor: 'border-[#d3d3d3]',
      bgColor: 'bg-gradient-to-br from-[#d3d3d3]/30 to-[#f6f6f6]/30',
      description: 'Innovative Early Stage',
      badge: '⚡'
    }
  };

  const filteredCompanies = selectedTier === 'all' 
    ? companies 
    : companies.filter(c => c.tier === selectedTier);

  const getTierStats = (tier: CompanyTier) => {
    const tierCompanies = companies.filter(c => c.tier === tier);
    return {
      count: tierCompanies.length,
      applications: tierCompanies.reduce((acc, c) => acc + c.applications, 0)
    };
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f6f6f6] to-[#ffffff]">
      <Sidebar currentScreen="applied-companies" navigateTo={navigateTo} />
      
      <main className="flex-1 overflow-x-hidden">
        <TopBar navigateTo={navigateTo} />
        
        <div className="pt-20 px-4 sm:px-6 lg:px-8 pb-8">
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <h1 className="text-[#000000] text-2xl sm:text-3xl lg:text-4xl">Top Growing Companies</h1>
              <TrendingUp className="w-6 h-6 text-[#FFC300] animate-pulse" />
            </div>
            <p className="text-[#6f6f6f]">Fastest growing companies segmented by tier with AI-powered insights</p>
          </div>

          {/* Tier Filter Tabs */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Filter className="w-5 h-5 text-[#FFC300]" />
              <h2 className="text-[#000000] text-lg sm:text-xl">Filter by Company Tier</h2>
            </div>
            <div className="bg-white rounded-2xl p-2 sm:p-3 shadow-xl border border-[#d3d3d3]/30">
              <div className="grid grid-cols-5 gap-2">
                <button
                  onClick={() => setSelectedTier('all')}
                  className={`px-2 py-2 sm:px-3 sm:py-3 rounded-xl transition-all font-medium text-xs sm:text-sm flex flex-col sm:flex-row items-center justify-center gap-1 ${
                    selectedTier === 'all'
                      ? 'bg-gradient-to-r from-[#023047] to-[#034563] text-[#f6f6f6] shadow-lg shadow-[#023047]/30'
                      : 'text-[#6f6f6f] hover:bg-[#f6f6f6] hover:text-[#023047]'
                  }`}
                >
                  <Star className="w-4 h-4" />
                  <span className="hidden lg:inline">All Tiers</span>
                  <span className="lg:hidden text-[10px]">All</span>
                  <span className={`px-1.5 py-0.5 rounded-lg text-[10px] font-semibold ${
                    selectedTier === 'all'
                      ? 'bg-[#FFC300] text-[#000000]'
                      : 'bg-[#d3d3d3]/30 text-[#6f6f6f]'
                  }`}>
                    {companies.length}
                  </span>
                </button>
                {(Object.keys(tierInfo) as CompanyTier[]).map((tier) => {
                  const info = tierInfo[tier];
                  const Icon = info.icon;
                  const stats = getTierStats(tier);
                  return (
                    <button
                      key={tier}
                      onClick={() => setSelectedTier(tier)}
                      className={`px-2 py-2 sm:px-3 sm:py-3 rounded-xl transition-all font-medium text-xs sm:text-sm flex flex-col sm:flex-row items-center justify-center gap-1 ${
                        selectedTier === tier
                          ? `bg-gradient-to-r ${info.color} ${info.textColor} shadow-lg`
                          : 'text-[#6f6f6f] hover:bg-[#f6f6f6] hover:text-[#023047]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="hidden lg:inline text-xs">{info.name}</span>
                      <span className="lg:hidden text-sm">{info.badge}</span>
                      <span className={`px-1.5 py-0.5 rounded-lg text-[10px] font-semibold ${
                        selectedTier === tier
                          ? tier === 'elite' || tier === 'startup'
                            ? 'bg-[#023047] text-[#FFC300]'
                            : 'bg-[#FFC300] text-[#000000]'
                          : 'bg-[#d3d3d3]/30 text-[#6f6f6f]'
                      }`}>
                        {stats.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Tier Stats Cards */}
          {selectedTier === 'all' && (
            <div className="mb-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
              {(Object.keys(tierInfo) as CompanyTier[]).map((tier) => {
                const info = tierInfo[tier];
                const stats = getTierStats(tier);
                const Icon = info.icon;
                return (
                  <div 
                    key={tier}
                    className={`${info.bgColor} rounded-2xl p-4 border-2 ${info.borderColor}/30 shadow-lg transform hover:scale-105 transition-all cursor-pointer`}
                    onClick={() => setSelectedTier(tier)}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className={`w-10 h-10 bg-gradient-to-br ${info.color} rounded-xl flex items-center justify-center shadow-lg`}>
                        <Icon className={`w-5 h-5 ${info.textColor}`} />
                      </div>
                      <span className="text-xl">{info.badge}</span>
                    </div>
                    <h3 className="text-[#000000] font-medium mb-1 text-sm sm:text-base">{info.name}</h3>
                    <p className="text-[#6f6f6f] text-xs mb-3">{info.description}</p>
                    <div className="flex items-center justify-between pt-3 border-t border-[#d3d3d3]/30">
                      <div>
                        <p className="text-[#000000] text-xl sm:text-2xl font-semibold">{stats.count}</p>
                        <p className="text-[#6f6f6f] text-[10px] sm:text-xs">Companies</p>
                      </div>
                      <div>
                        <p className="text-[#000000] text-xl sm:text-2xl font-semibold">{stats.applications}</p>
                        <p className="text-[#6f6f6f] text-[10px] sm:text-xs">Apps</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Active Filter Display */}
          {selectedTier !== 'all' && (
            <div className="mb-6 bg-white rounded-2xl p-3 sm:p-4 shadow-xl border border-[#d3d3d3]/30">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <div className={`w-10 h-10 bg-gradient-to-br ${tierInfo[selectedTier].color} rounded-xl flex items-center justify-center`}>
                    {(() => {
                      const ActiveIcon = tierInfo[selectedTier].icon;
                      return <ActiveIcon className={`w-5 h-5 ${tierInfo[selectedTier].textColor}`} />;
                    })()}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[#000000] font-medium text-sm sm:text-base">{tierInfo[selectedTier].name}</h3>
                    <p className="text-[#6f6f6f] text-xs sm:text-sm">{tierInfo[selectedTier].description}</p>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3 sm:ml-4">
                    <div className="bg-[#f6f6f6] px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg">
                      <span className="text-[#000000] font-semibold text-sm">{filteredCompanies.length}</span>
                      <span className="text-[#6f6f6f] text-xs ml-1">Co.</span>
                    </div>
                    <div className="bg-[#f6f6f6] px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg">
                      <span className="text-[#000000] font-semibold text-sm">
                        {filteredCompanies.reduce((acc, c) => acc + c.applications, 0)}
                      </span>
                      <span className="text-[#6f6f6f] text-xs ml-1">Apps</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedTier('all')}
                  className="w-full sm:w-auto px-4 py-2 text-[#6f6f6f] border-2 border-[#d3d3d3] rounded-xl hover:border-[#023047] hover:text-[#023047] transition-all text-xs sm:text-sm font-medium"
                >
                  Clear Filter
                </button>
              </div>
            </div>
          )}

          {/* Companies Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {filteredCompanies.map((company) => {
              const info = tierInfo[company.tier];
              const Icon = info.icon;
              return (
                <div 
                  key={company.id} 
                  className={`bg-white rounded-2xl p-4 sm:p-6 shadow-xl border-2 ${info.borderColor}/30 hover:border-[#FFC300] transition-all transform hover:scale-[1.02]`}
                >
                  {/* Tier Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`flex items-center gap-1.5 sm:gap-2 px-2 py-1 sm:px-3 sm:py-1.5 rounded-xl bg-gradient-to-r ${info.color} shadow-lg`}>
                      <Icon className={`w-3 h-3 sm:w-4 sm:h-4 ${info.textColor}`} />
                      <span className={`${info.textColor} text-[10px] sm:text-xs font-semibold hidden sm:inline`}>{info.name}</span>
                      <span className="text-xs sm:text-sm">{info.badge}</span>
                    </div>
                    <div className="bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] px-2 py-1 sm:px-4 sm:py-2 rounded-xl shadow-lg font-medium text-xs sm:text-sm whitespace-nowrap">
                      {company.applications} {company.applications === 1 ? 'App' : 'Apps'}
                    </div>
                  </div>

                  <div className="flex items-start gap-3 mb-4">
                    <div className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br ${info.color} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg`}>
                      <Building2 className={`w-6 h-6 sm:w-8 sm:h-8 ${info.textColor}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <h3 className="text-[#000000] text-sm sm:text-base font-medium">{company.name}</h3>
                        <div className="flex items-center gap-1 bg-gradient-to-r from-[#FFC300]/20 to-[#ffdd57]/20 px-2 py-0.5 rounded-lg border border-[#FFC300]/30">
                          <TrendingUp className="w-3 h-3 text-[#023047]" />
                          <span className="text-[#023047] text-xs font-medium">{company.matchScore}%</span>
                        </div>
                      </div>
                      <div className="space-y-1 text-sm text-[#6f6f6f]">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>{company.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Briefcase className="w-4 h-4" />
                          <span>{company.industry}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          <span>{company.employees} employees</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Additional Info based on Tier */}
                  <div className="mb-4 p-2 sm:p-3 bg-[#f6f6f6] rounded-xl">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      {company.tier === 'elite' || company.tier === 'enterprise' ? (
                        <>
                          <div className="flex items-center gap-2">
                            <Award className="w-4 h-4 text-[#FFC300]" />
                            <span className="text-[#6f6f6f]">Market Cap:</span>
                          </div>
                          <span className="text-[#023047] font-semibold">{company.valuation}</span>
                        </>
                      ) : (
                        <>
                          <div className="flex items-center gap-2">
                            <Rocket className="w-4 h-4 text-[#FFC300]" />
                            <span className="text-[#6f6f6f]">Funding:</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[#023047] font-semibold">{company.funding}</span>
                            <span className="text-[#6f6f6f]">•</span>
                            <span className="text-[#023047] font-semibold">{company.valuation}</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#d3d3d3]/30">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-[#FFC300]" />
                      <p className="text-[#000000] text-xs sm:text-sm font-medium">Open Positions:</p>
                    </div>
                    <div className="space-y-1.5 sm:space-y-2 mb-3">
                      {company.positions.map((position, index) => (
                        <div 
                          key={index}
                          className="px-2 py-1.5 sm:px-3 sm:py-2 bg-gradient-to-r from-[#f6f6f6] to-white rounded-xl text-[#023047] text-xs sm:text-sm border border-[#d3d3d3]/30"
                        >
                          {position}
                        </div>
                      ))}
                    </div>

                    {/* Growth Rate Badge */}
                    <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200/50 mb-3">
                      <div className="flex items-center gap-2">
                        <Flame className="w-4 h-4 text-green-600" />
                        <span className="text-[#000000] text-xs sm:text-sm font-medium">YoY Growth:</span>
                      </div>
                      <div className="flex items-center gap-1 bg-gradient-to-r from-green-500 to-emerald-600 px-3 py-1 rounded-lg shadow-lg">
                        <ArrowUp className="w-3 h-3 text-white" />
                        <span className="text-white font-bold text-sm">{company.growthRate}</span>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => navigateTo('company-view')}
                    className={`w-full py-2.5 sm:py-3 border-2 ${info.borderColor} text-[#023047] rounded-xl hover:bg-gradient-to-r hover:from-[#023047] hover:to-[#034563] hover:text-white transition-all font-medium text-xs sm:text-sm transform hover:scale-[1.02] active:scale-[0.98]`}
                  >
                    View Company Profile
                  </button>
                </div>
              );
            })}
          </div>

          {/* Empty State */}
          {filteredCompanies.length === 0 && (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-[#d3d3d3]/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-10 h-10 text-[#6f6f6f]" />
              </div>
              <h3 className="text-[#000000] text-xl mb-2">No companies found in this tier</h3>
              <p className="text-[#6f6f6f] mb-6">Try selecting a different tier or view all companies</p>
              <button
                onClick={() => setSelectedTier('all')}
                className="bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] px-6 py-3 rounded-xl hover:shadow-lg hover:shadow-[#FFC300]/30 transition-all transform hover:scale-105 font-medium"
              >
                View All Companies
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
