import { useState } from 'react';
import { Login } from './components/Login';
import { SignUp } from './components/SignUp';
import { OTPVerification } from './components/OTPVerification';
import { Dashboard } from './components/Dashboard';
import { RecentJobs } from './components/RecentJobs';
import { AppliedCompanies } from './components/AppliedCompanies';
import { AppliedJobs } from './components/AppliedJobs';
import { ApplicationDetails } from './components/ApplicationDetails';
import { ContactRecruiter } from './components/ContactRecruiter';
import { WithdrawApplication } from './components/WithdrawApplication';
import { MatchedJobs } from './components/MatchedJobs';
import { JobListings } from './components/JobListings';
import { Internships } from './components/Internships';
import { JobView } from './components/JobView';
import { InternshipView } from './components/InternshipView';
import { JobApplication } from './components/JobApplication';
import { InternshipApplication } from './components/InternshipApplication';
import { Courses } from './components/Courses';
import { Freelancing } from './components/Freelancing';
import { FreelancingApplication } from './components/FreelancingApplication';
import { Settings } from './components/Settings';
import { Profile } from './components/Profile';
import { ChatManagement } from './components/ChatManagement';
import { CompanyView } from './components/CompanyView';
import { ResumeBuilder } from './components/ResumeBuilder';
import { ResumeEditor } from './components/ResumeEditor';
import { SavedResumes } from './components/SavedResumes';
import { InterviewTutor } from './components/InterviewTutor';
import { TutorDetails } from './components/TutorDetails';
import { TutorPayment } from './components/TutorPayment';
import { PaymentSuccess } from './components/PaymentSuccess';
import { Notifications } from './components/Notifications';
import { Saved } from './components/Saved';

export type Screen = 
  | 'login' 
  | 'signup' 
  | 'otp' 
  | 'dashboard' 
  | 'recent-jobs' 
  | 'applied-companies'
  | 'company-view'
  | 'applied-jobs'
  | 'application-details'
  | 'contact-recruiter'
  | 'withdraw-application' 
  | 'matched-jobs' 
  | 'job-listings'
  | 'internships'
  | 'job-view'
  | 'internship-view'
  | 'job-application'
  | 'internship-application'
  | 'courses'
  | 'freelancing'
  | 'freelancing-application'
  | 'resume-builder'
  | 'resume-editor'
  | 'saved-resumes'
  | 'interview-tutor'
  | 'tutor-details'
  | 'tutor-payment'
  | 'payment-success'
  | 'saved'
  | 'settings' 
  | 'profile' 
  | 'notifications'
  | 'chat';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setCurrentScreen('otp');
  };

  const handleOTPVerified = () => {
    setIsAuthenticated(true);
    setCurrentScreen('dashboard');
  };

  const handleSignUpClick = () => {
    setCurrentScreen('signup');
  };

  const handleBackToLogin = () => {
    setCurrentScreen('login');
  };

  const navigateTo = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  // Render authentication screens
  if (!isAuthenticated) {
    switch (currentScreen) {
      case 'login':
        return <Login onLogin={handleLogin} onSignUpClick={handleSignUpClick} />;
      case 'signup':
        return <SignUp onSignUp={handleLogin} onBackToLogin={handleBackToLogin} />;
      case 'otp':
        return <OTPVerification onVerified={handleOTPVerified} />;
      default:
        return <Login onLogin={handleLogin} onSignUpClick={handleSignUpClick} />;
    }
  }

  // Render main app screens
  switch (currentScreen) {
    case 'dashboard':
      return <Dashboard navigateTo={navigateTo} />;
    case 'recent-jobs':
      return <RecentJobs navigateTo={navigateTo} />;
    case 'applied-companies':
      return <AppliedCompanies navigateTo={navigateTo} />;
    case 'company-view':
      return <CompanyView navigateTo={navigateTo} />;
    case 'applied-jobs':
      return <AppliedJobs navigateTo={navigateTo} />;
    case 'application-details':
      return <ApplicationDetails navigateTo={navigateTo} />;
    case 'contact-recruiter':
      return <ContactRecruiter navigateTo={navigateTo} />;
    case 'withdraw-application':
      return <WithdrawApplication navigateTo={navigateTo} />;
    case 'matched-jobs':
      return <MatchedJobs navigateTo={navigateTo} />;
    case 'job-listings':
      return <JobListings navigateTo={navigateTo} />;
    case 'internships':
      return <Internships navigateTo={navigateTo} />;
    case 'job-view':
      return <JobView navigateTo={navigateTo} />;
    case 'internship-view':
      return <InternshipView navigateTo={navigateTo} />;
    case 'job-application':
      return <JobApplication navigateTo={navigateTo} />;
    case 'internship-application':
      return <InternshipApplication navigateTo={navigateTo} />;
    case 'courses':
      return <Courses navigateTo={navigateTo} />;
    case 'freelancing':
      return <Freelancing navigateTo={navigateTo} />;
    case 'freelancing-application':
      return <FreelancingApplication navigateTo={navigateTo} />;
    case 'resume-builder':
      return <ResumeBuilder navigateTo={navigateTo} />;
    case 'resume-editor':
      return <ResumeEditor navigateTo={navigateTo} />;
    case 'saved-resumes':
      return <SavedResumes navigateTo={navigateTo} />;
    case 'interview-tutor':
      return <InterviewTutor navigateTo={navigateTo} />;
    case 'tutor-details':
      return <TutorDetails navigateTo={navigateTo} />;
    case 'tutor-payment':
      return <TutorPayment navigateTo={navigateTo} />;
    case 'payment-success':
      return <PaymentSuccess navigateTo={navigateTo} />;
    case 'saved':
      return <Saved navigateTo={navigateTo} />;
    case 'settings':
      return <Settings navigateTo={navigateTo} />;
    case 'profile':
      return <Profile navigateTo={navigateTo} />;
    case 'notifications':
      return <Notifications navigateTo={navigateTo} />;
    case 'chat':
      return <ChatManagement navigateTo={navigateTo} />;
    default:
      return <Dashboard navigateTo={navigateTo} />;
  }
}