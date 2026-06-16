import { MapPin, Briefcase, Clock, DollarSign } from 'lucide-react';
import { Job } from '../data/mockJobs';

interface JobCardProps {
  job: Job;
  onClick: () => void;
}

export function JobCard({ job, onClick }: JobCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:shadow-md hover:border-blue-300 transition-all cursor-pointer"
    >
      <div className="flex items-start gap-4">
        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
          <span className="text-white text-xl">{job.company.charAt(0)}</span>
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="text-gray-900 mb-1">{job.title}</h3>
          <p className="text-gray-600 mb-3">{job.company}</p>
          
          <div className="flex flex-wrap gap-3 mb-3">
            <div className="flex items-center gap-1 text-gray-600">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{job.location}</span>
            </div>
            <div className="flex items-center gap-1 text-gray-600">
              <Briefcase className="w-4 h-4" />
              <span className="text-sm">{job.type}</span>
            </div>
            <div className="flex items-center gap-1 text-gray-600">
              <Clock className="w-4 h-4" />
              <span className="text-sm">{job.postedDate}</span>
            </div>
            <div className="flex items-center gap-1 text-gray-600">
              <DollarSign className="w-4 h-4" />
              <span className="text-sm">{job.salary}</span>
            </div>
          </div>
          
          <p className="text-gray-600 mb-3 line-clamp-2">{job.description}</p>
          
          <div className="flex flex-wrap gap-2">
            {job.tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
