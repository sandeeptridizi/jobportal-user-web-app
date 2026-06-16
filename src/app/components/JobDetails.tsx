import { X, MapPin, Briefcase, Clock, DollarSign, Building2 } from 'lucide-react';
import { Job } from '../data/mockJobs';

interface JobDetailsProps {
  job: Job;
  onClose: () => void;
}

export function JobDetails({ job, onClose }: JobDetailsProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h2 className="text-gray-900">Job Details</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>
        
        <div className="p-6">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-white text-2xl">{job.company.charAt(0)}</span>
            </div>
            
            <div className="flex-1">
              <h3 className="text-gray-900 mb-2">{job.title}</h3>
              <div className="flex items-center gap-2 text-gray-600 mb-3">
                <Building2 className="w-5 h-5" />
                <span>{job.company}</span>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-1 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-1 text-gray-600">
                  <Briefcase className="w-4 h-4" />
                  <span>{job.type}</span>
                </div>
                <div className="flex items-center gap-1 text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>{job.postedDate}</span>
                </div>
                <div className="flex items-center gap-1 text-gray-600">
                  <DollarSign className="w-4 h-4" />
                  <span>{job.salary}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {job.tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
          
          <div className="space-y-6">
            <div>
              <h4 className="text-gray-900 mb-2">Job Description</h4>
              <p className="text-gray-600">{job.description}</p>
            </div>
            
            <div>
              <h4 className="text-gray-900 mb-2">Responsibilities</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                {job.responsibilities.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-gray-900 mb-2">Requirements</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                {job.requirements.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-gray-900 mb-2">Benefits</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                {job.benefits.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="mt-8 flex gap-4">
            <button className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Apply Now
            </button>
            <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              Save Job
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
