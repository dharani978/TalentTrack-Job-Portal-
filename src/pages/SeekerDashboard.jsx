import { Link } from 'react-router-dom';
import {
    Briefcase,
    FileText,
    Bookmark,
    Clock,
    CheckCircle,
    XCircle,
    TrendingUp,
    ArrowRight,
    User
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useJobs } from '../context/JobContext';
import JobCard from '../components/jobs/JobCard';

function SeekerDashboard() {
    const { user } = useAuth();
    const { getUserApplications, getUserSavedJobs, jobs, getJob } = useJobs();

    const applications = getUserApplications(user?.id);
    const savedJobs = getUserSavedJobs(user?.id);

    const getStatusCounts = () => {
        const counts = {
            pending: 0,
            reviewed: 0,
            shortlisted: 0,
            rejected: 0,
            hired: 0
        };
        applications.forEach(app => {
            if (counts[app.status] !== undefined) {
                counts[app.status]++;
            }
        });
        return counts;
    };

    const statusCounts = getStatusCounts();

    const getStatusIcon = (status) => {
        switch (status) {
            case 'pending': return <Clock size={18} />;
            case 'reviewed': return <FileText size={18} />;
            case 'shortlisted': return <TrendingUp size={18} />;
            case 'rejected': return <XCircle size={18} />;
            case 'hired': return <CheckCircle size={18} />;
            default: return <FileText size={18} />;
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending': return 'var(--warning)';
            case 'reviewed': return 'var(--info)';
            case 'shortlisted': return 'var(--primary)';
            case 'rejected': return 'var(--danger)';
            case 'hired': return 'var(--success)';
            default: return 'var(--text-muted)';
        }
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    const stats = [
        {
            label: 'Total Applications',
            value: applications.length,
            icon: FileText,
            color: 'gradient-primary'
        },
        {
            label: 'Pending Review',
            value: statusCounts.pending,
            icon: Clock,
            color: 'dashboard-stat accent'
        },
        {
            label: 'Shortlisted',
            value: statusCounts.shortlisted,
            icon: TrendingUp,
            color: 'dashboard-stat'
        },
        {
            label: 'Saved Jobs',
            value: savedJobs.length,
            icon: Bookmark,
            color: 'dashboard-stat secondary'
        }
    ];

    return (
        <div className="py-4 fade-in" style={{ minHeight: '100vh', background: 'var(--bg-secondary)' }}>
            <div className="container">
                {/* Header */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h1 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>
                            Welcome back, {user?.name?.split(' ')[0]}!
                        </h1>
                        <p className="mb-0" style={{ color: 'var(--text-secondary)' }}>
                            Here's what's happening with your job search
                        </p>
                    </div>
                    <Link to="/jobs" className="btn-primary-custom d-none d-md-flex">
                        <Briefcase size={18} />
                        Browse Jobs
                    </Link>
                </div>

                {/* Shortlisted Notification Banner */}
                {(() => {
                    const shortlistedApps = applications.filter(app => app.status === 'shortlisted');
                    if (shortlistedApps.length > 0) {
                        return (
                            <div
                                className="mb-4 p-4 rounded-3 d-flex align-items-center gap-3"
                                style={{
                                    background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
                                    border: '1px solid var(--primary)'
                                }}
                            >
                                <div
                                    className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                                    style={{
                                        width: '48px',
                                        height: '48px',
                                        background: 'linear-gradient(135deg, var(--primary) 0%, #8b5cf6 100%)'
                                    }}
                                >
                                    <TrendingUp size={24} className="text-white" />
                                </div>
                                <div className="flex-grow-1">
                                    <h6 className="mb-1 fw-bold" style={{ color: 'var(--primary)' }}>
                                        🎉 Congratulations! You've been shortlisted!
                                    </h6>
                                    <p className="mb-0 small" style={{ color: 'var(--text-secondary)' }}>
                                        {shortlistedApps.length === 1 ? (
                                            <>You have been shortlisted for <strong>{getJob(shortlistedApps[0].jobId)?.title}</strong> at <strong>{getJob(shortlistedApps[0].jobId)?.company}</strong>.</>
                                        ) : (
                                            <>You have been shortlisted for <strong>{shortlistedApps.length} positions</strong>! Check your applications for details.</>
                                        )}
                                    </p>
                                </div>
                                <Link
                                    to="/applications"
                                    className="btn-primary-custom py-2 px-3 flex-shrink-0"
                                    style={{ fontSize: '0.875rem' }}
                                >
                                    View Details
                                </Link>
                            </div>
                        );
                    }
                    return null;
                })()}

                {/* Hired Notification Banner */}
                {(() => {
                    const hiredApps = applications.filter(app => app.status === 'hired');
                    if (hiredApps.length > 0) {
                        return (
                            <div
                                className="mb-4 p-4 rounded-3 d-flex align-items-center gap-3"
                                style={{
                                    background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(20, 184, 166, 0.1) 100%)',
                                    border: '1px solid var(--success)'
                                }}
                            >
                                <div
                                    className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                                    style={{
                                        width: '48px',
                                        height: '48px',
                                        background: 'linear-gradient(135deg, var(--success) 0%, #14b8a6 100%)'
                                    }}
                                >
                                    <CheckCircle size={24} className="text-white" />
                                </div>
                                <div className="flex-grow-1">
                                    <h6 className="mb-1 fw-bold" style={{ color: 'var(--success)' }}>
                                        🎊 Amazing News! You've been hired!
                                    </h6>
                                    <p className="mb-0 small" style={{ color: 'var(--text-secondary)' }}>
                                        {hiredApps.length === 1 ? (
                                            <>Congratulations on your new role as <strong>{getJob(hiredApps[0].jobId)?.title}</strong> at <strong>{getJob(hiredApps[0].jobId)?.company}</strong>!</>
                                        ) : (
                                            <>You have received <strong>{hiredApps.length} job offers</strong>! Check your applications for details.</>
                                        )}
                                    </p>
                                </div>
                                <Link
                                    to="/applications"
                                    className="btn-primary-custom py-2 px-3 flex-shrink-0"
                                    style={{ fontSize: '0.875rem', background: 'linear-gradient(135deg, var(--success) 0%, #14b8a6 100%)' }}
                                >
                                    View Details
                                </Link>
                            </div>
                        );
                    }
                    return null;
                })()}

                {/* Stats */}
                <div className="row g-4 mb-4">
                    {stats.map((stat, index) => (
                        <div key={index} className="col-6 col-lg-3">
                            <div className={stat.color} style={{ borderRadius: '16px', padding: '1.5rem' }}>
                                <div className="d-flex justify-content-between align-items-start mb-3">
                                    <stat.icon size={24} className="text-white opacity-75" />
                                </div>
                                <h3 className="fw-bold mb-1 text-white">{stat.value}</h3>
                                <p className="mb-0 small text-white opacity-75">{stat.label}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="row g-4">
                    {/* Recent Applications */}
                    <div className="col-lg-8">
                        <div className="card-custom">
                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <h5 className="fw-bold mb-0" style={{ color: 'var(--text-primary)' }}>
                                    Recent Applications
                                </h5>
                                <Link to="/applications" className="small d-flex align-items-center gap-1" style={{ color: 'var(--primary)' }}>
                                    View All <ArrowRight size={14} />
                                </Link>
                            </div>

                            {applications.length > 0 ? (
                                <div className="d-flex flex-column gap-3">
                                    {applications.slice(0, 5).map(app => {
                                        const job = getJob(app.jobId);
                                        if (!job) return null;
                                        return (
                                            <div
                                                key={app.id}
                                                className="d-flex justify-content-between align-items-center p-3 rounded-3"
                                                style={{ background: 'var(--bg-secondary)' }}
                                            >
                                                <div className="d-flex align-items-center gap-3">
                                                    <div
                                                        className="company-logo"
                                                        style={{ width: '50px', height: '50px' }}
                                                    >
                                                        {job.company.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <Link
                                                            to={`/jobs/${job.id}`}
                                                            className="fw-semibold text-decoration-none"
                                                            style={{ color: 'var(--text-primary)' }}
                                                        >
                                                            {job.title}
                                                        </Link>
                                                        <p className="mb-0 small" style={{ color: 'var(--text-muted)' }}>
                                                            {job.company} • Applied {formatDate(app.appliedAt)}
                                                        </p>
                                                    </div>
                                                </div>
                                                <span
                                                    className="d-flex align-items-center gap-1 badge-custom"
                                                    style={{
                                                        color: getStatusColor(app.status),
                                                        background: `${getStatusColor(app.status)}20`
                                                    }}
                                                >
                                                    {getStatusIcon(app.status)}
                                                    {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="empty-state">
                                    <FileText size={48} className="mb-3" style={{ color: 'var(--text-muted)' }} />
                                    <h6 className="fw-bold mb-2" style={{ color: 'var(--text-primary)' }}>No applications yet</h6>
                                    <p className="mb-3" style={{ color: 'var(--text-muted)' }}>
                                        Start applying to jobs to track your progress here
                                    </p>
                                    <Link to="/jobs" className="btn-primary-custom">
                                        Browse Jobs
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Profile Completion & Saved Jobs */}
                    <div className="col-lg-4">
                        {/* Profile Completion */}
                        <div className="card-custom mb-4">
                            <h6 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>Profile Completion</h6>
                            <div className="d-flex align-items-center gap-3 mb-3">
                                <div className="avatar avatar-sm">
                                    {user?.name?.charAt(0).toUpperCase()}
                                </div>
                                <div className="flex-grow-1">
                                    <div className="progress-custom">
                                        <div
                                            className="progress-bar-custom"
                                            style={{ width: user?.resume ? '100%' : user?.skills?.length > 0 ? '75%' : '50%' }}
                                        ></div>
                                    </div>
                                </div>
                                <span className="small fw-medium" style={{ color: 'var(--text-primary)' }}>
                                    {user?.resume ? '100%' : user?.skills?.length > 0 ? '75%' : '50%'}
                                </span>
                            </div>
                            <ul className="list-unstyled mb-0 small">
                                <li className="d-flex align-items-center gap-2 mb-2" style={{ color: 'var(--text-secondary)' }}>
                                    <CheckCircle size={14} style={{ color: 'var(--success)' }} />
                                    Basic information added
                                </li>
                                <li className="d-flex align-items-center gap-2 mb-2" style={{ color: user?.skills?.length > 0 ? 'var(--text-secondary)' : 'var(--text-muted)' }}>
                                    {user?.skills?.length > 0 ? (
                                        <CheckCircle size={14} style={{ color: 'var(--success)' }} />
                                    ) : (
                                        <div style={{ width: '14px', height: '14px', borderRadius: '50%', border: '2px solid var(--border-color)' }}></div>
                                    )}
                                    Add your skills
                                </li>
                                <li className="d-flex align-items-center gap-2" style={{ color: user?.resume ? 'var(--text-secondary)' : 'var(--text-muted)' }}>
                                    {user?.resume ? (
                                        <CheckCircle size={14} style={{ color: 'var(--success)' }} />
                                    ) : (
                                        <div style={{ width: '14px', height: '14px', borderRadius: '50%', border: '2px solid var(--border-color)' }}></div>
                                    )}
                                    Upload your resume
                                </li>
                            </ul>
                            <Link
                                to="/profile"
                                className="btn-secondary-custom w-100 mt-3 text-decoration-none d-flex align-items-center justify-content-center gap-2"
                            >
                                <User size={16} />
                                <span>Complete Profile</span>
                            </Link>
                        </div>

                        {/* Saved Jobs */}
                        <div className="card-custom">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h6 className="fw-bold mb-0" style={{ color: 'var(--text-primary)' }}>Saved Jobs</h6>
                                <span className="badge-custom badge-primary">{savedJobs.length}</span>
                            </div>
                            {savedJobs.length > 0 ? (
                                <div className="d-flex flex-column gap-2">
                                    {savedJobs.slice(0, 3).map(job => (
                                        <Link
                                            key={job.id}
                                            to={`/jobs/${job.id}`}
                                            className="d-flex align-items-center gap-2 p-2 rounded-3 text-decoration-none"
                                            style={{ background: 'var(--bg-secondary)' }}
                                        >
                                            <div className="company-logo" style={{ width: '36px', height: '36px', fontSize: '0.875rem' }}>
                                                {job.company.charAt(0)}
                                            </div>
                                            <div className="flex-grow-1 overflow-hidden">
                                                <p className="mb-0 small fw-medium text-truncate" style={{ color: 'var(--text-primary)' }}>
                                                    {job.title}
                                                </p>
                                                <p className="mb-0 small text-truncate" style={{ color: 'var(--text-muted)' }}>
                                                    {job.company}
                                                </p>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            ) : (
                                <p className="small mb-0" style={{ color: 'var(--text-muted)' }}>
                                    No saved jobs yet. Browse jobs and save the ones you're interested in.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SeekerDashboard;
