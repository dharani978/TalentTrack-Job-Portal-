import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom';
import {
    MapPin,
    Clock,
    DollarSign,
    Building,
    Briefcase,
    Calendar,
    Globe,
    ArrowLeft,
    Bookmark,
    BookmarkCheck,
    CheckCircle,
    Share2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useJobs } from '../context/JobContext';
import { useToast } from '../context/ToastContext';


function JobDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const { user, isAuthenticated, isSeeker } = useAuth();
    const { getJob, saveJob, isJobSaved, hasApplied, applyToJob } = useJobs();
    const toast = useToast();

    const [job, setJob] = useState(null);


    useEffect(() => {
        const jobData = getJob(id);
        if (jobData) {
            setJob(jobData);
        } else {
            navigate('/jobs');
        }


    }, [id, getJob, navigate, location.state, isSeeker]);

    if (!job) {
        return (
            <div className="min-vh-100 d-flex align-items-center justify-content-center">
                <div className="spinner"></div>
            </div>
        );
    }

    const formatSalary = (min, max) => {
        if (min >= 1000) {
            return `$${(min / 1000).toFixed(0)}k - $${(max / 1000).toFixed(0)}k per year`;
        }
        return `$${min} - $${max} per hour`;
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric'
        });
    };

    const daysAgo = (date) => {
        const diff = Date.now() - new Date(date).getTime();
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        if (days === 0) return 'Today';
        if (days === 1) return 'Yesterday';
        return `${days} days ago`;
    };

    const handleSave = () => {
        if (!isAuthenticated) {
            navigate('/login', { state: { from: location } });
            return;
        }
        saveJob(job.id);
        toast.success(isJobSaved(job.id) ? 'Job removed from saved' : 'Job saved successfully');
    };



    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: job.title,
                text: `Check out this job: ${job.title} at ${job.company}`,
                url: window.location.href
            });
        } else {
            navigator.clipboard.writeText(window.location.href);
            toast.success('Link copied to clipboard!');
        }
    };

    const applied = hasApplied(job.id);
    const saved = isJobSaved(job.id);

    return (
        <div className="py-4 fade-in" style={{ minHeight: '100vh', background: 'var(--bg-secondary)' }}>
            <div className="container">
                {/* Back Button */}
                <button
                    onClick={() => navigate(-1)}
                    className="d-flex align-items-center gap-2 mb-4 border-0 bg-transparent"
                    style={{ color: 'var(--text-secondary)', cursor: 'pointer' }}
                >
                    <ArrowLeft size={20} />
                    Back to Jobs
                </button>

                <div className="row g-4">
                    {/* Main Content */}
                    <div className="col-lg-8">
                        <div className="card-custom mb-4">
                            {/* Header */}
                            <div className="d-flex justify-content-between align-items-start mb-4">
                                <div className="d-flex gap-3">
                                    <div className="company-logo" style={{ width: '80px', height: '80px' }}>
                                        {job.companyLogo ? (
                                            <img src={job.companyLogo} alt={job.company} className="w-100 h-100 object-fit-cover rounded-3" />
                                        ) : (
                                            <Building size={32} />
                                        )}
                                    </div>
                                    <div>
                                        <h1 className="h3 fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>
                                            {job.title}
                                        </h1>
                                        <p className="mb-2" style={{ color: 'var(--text-secondary)' }}>
                                            {job.company}
                                        </p>
                                        <div className="d-flex flex-wrap gap-2">
                                            <span className="badge-custom badge-primary">
                                                <Briefcase size={12} />
                                                {job.type}
                                            </span>
                                            {job.remote && (
                                                <span className="badge-custom badge-success">Remote</span>
                                            )}
                                            {applied && (
                                                <span className="badge-custom badge-primary">
                                                    <CheckCircle size={12} />
                                                    Applied
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div className="d-flex gap-2">
                                    <button
                                        onClick={handleShare}
                                        className="p-2 rounded-3 border-0"
                                        style={{ background: 'var(--bg-secondary)', cursor: 'pointer' }}
                                    >
                                        <Share2 size={20} />
                                    </button>
                                    {isSeeker && (
                                        <button
                                            onClick={handleSave}
                                            className="p-2 rounded-3 border-0"
                                            style={{
                                                background: saved ? 'rgba(99, 102, 241, 0.1)' : 'var(--bg-secondary)',
                                                color: saved ? 'var(--primary)' : 'var(--text-secondary)',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            {saved ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Info Bar */}
                            <div className="d-flex flex-wrap gap-4 mb-4 pb-4 border-bottom" style={{ borderColor: 'var(--border-color)' }}>
                                <div className="d-flex align-items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                                    <MapPin size={18} style={{ color: 'var(--primary)' }} />
                                    {job.location}
                                </div>
                                <div className="d-flex align-items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                                    <DollarSign size={18} style={{ color: 'var(--primary)' }} />
                                    {formatSalary(job.salaryMin, job.salaryMax)}
                                </div>
                                <div className="d-flex align-items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                                    <Clock size={18} style={{ color: 'var(--primary)' }} />
                                    Posted {daysAgo(job.postedAt)}
                                </div>
                            </div>

                            {/* Description */}
                            <div className="mb-4">
                                <h5 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>Job Description</h5>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
                                    {job.description}
                                </p>
                            </div>

                            {/* Qualifications */}
                            {job.qualifications && job.qualifications.length > 0 && (
                                <div className="mb-4">
                                    <h5 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>Qualifications</h5>
                                    <ul className="list-unstyled">
                                        {job.qualifications.map((qual, index) => (
                                            <li key={index} className="d-flex align-items-start gap-2 mb-2" style={{ color: 'var(--text-secondary)' }}>
                                                <CheckCircle size={18} style={{ color: 'var(--secondary)', flexShrink: 0, marginTop: '2px' }} />
                                                {qual}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Responsibilities */}
                            {job.responsibilities && job.responsibilities.length > 0 && (
                                <div className="mb-4">
                                    <h5 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>Responsibilities</h5>
                                    <ul className="list-unstyled">
                                        {job.responsibilities.map((resp, index) => (
                                            <li key={index} className="d-flex align-items-start gap-2 mb-2" style={{ color: 'var(--text-secondary)' }}>
                                                <CheckCircle size={18} style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '2px' }} />
                                                {resp}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Skills */}
                            {job.skills && job.skills.length > 0 && (
                                <div>
                                    <h5 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>Required Skills</h5>
                                    <div className="d-flex flex-wrap gap-2">
                                        {job.skills.map((skill, index) => (
                                            <span key={index} className="chip">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="col-lg-4">
                        {/* Apply Card */}
                        <div className="card-custom mb-4 sticky-top" style={{ top: '100px', zIndex: 10 }}>
                            <h5 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>Apply for this job</h5>

                            <div className="mb-4">
                                <div className="d-flex justify-content-between mb-2">
                                    <span style={{ color: 'var(--text-muted)' }}>Deadline</span>
                                    <span className="fw-medium" style={{ color: 'var(--text-primary)' }}>
                                        {formatDate(job.deadline)}
                                    </span>
                                </div>
                                <div className="d-flex justify-content-between">
                                    <span style={{ color: 'var(--text-muted)' }}>Applications</span>
                                    <span className="fw-medium" style={{ color: 'var(--text-primary)' }}>50+ applied</span>
                                </div>
                            </div>

                            {applied ? (
                                <div className="text-center p-3 rounded-3" style={{ background: 'rgba(16, 185, 129, 0.1)' }}>
                                    <CheckCircle size={24} style={{ color: 'var(--secondary)' }} className="mb-2" />
                                    <p className="mb-0 fw-medium" style={{ color: 'var(--secondary)' }}>
                                        You've applied!
                                    </p>
                                </div>
                            ) : isSeeker ? (
                                <button
                                    onClick={() => {
                                        applyToJob(job.id, { resume: user.resume });
                                        toast.success('Application submitted successfully!');
                                    }}
                                    className="btn-primary-custom w-100 py-3"
                                >
                                    Apply Now
                                </button>
                            ) : isAuthenticated ? (
                                <p className="text-center mb-0" style={{ color: 'var(--text-muted)' }}>
                                    Only job seekers can apply
                                </p>
                            ) : (
                                <Link to="/login" state={{ from: location }} className="btn-primary-custom w-100 py-3 text-center text-decoration-none">
                                    Login to Apply
                                </Link>
                            )}
                        </div>

                        {/* Company Info */}
                        <div className="card-custom">
                            <h5 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>About {job.company}</h5>
                            <div className="d-flex align-items-center gap-3 mb-3">
                                <div className="company-logo">
                                    {job.companyLogo ? (
                                        <img src={job.companyLogo} alt={job.company} className="w-100 h-100 object-fit-cover rounded-3" />
                                    ) : (
                                        <Building size={24} />
                                    )}
                                </div>
                                <div>
                                    <h6 className="mb-0 fw-bold" style={{ color: 'var(--text-primary)' }}>{job.company}</h6>
                                    <span className="small" style={{ color: 'var(--text-muted)' }}>Technology</span>
                                </div>
                            </div>
                            <div className="d-flex align-items-center gap-2 mb-2" style={{ color: 'var(--text-secondary)' }}>
                                <Globe size={16} />
                                <a href="#" style={{ color: 'var(--primary)' }}>Visit Website</a>
                            </div>
                            <div className="d-flex align-items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                                <MapPin size={16} />
                                {job.location}
                            </div>
                        </div>
                    </div>
                </div>
            </div>


        </div>
    );
}

export default JobDetails;
