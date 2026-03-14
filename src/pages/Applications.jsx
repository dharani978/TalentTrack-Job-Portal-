import { Link } from 'react-router-dom';
import {
    Clock,
    CheckCircle,
    XCircle,
    TrendingUp,
    FileText,
    ArrowLeft,
    Building
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useJobs } from '../context/JobContext';

function Applications() {
    const { user } = useAuth();
    const { getUserApplications, getJob } = useJobs();

    const applications = getUserApplications(user?.id);

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric'
        });
    };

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
            case 'pending': return { color: 'var(--warning)', bg: 'rgba(245, 158, 11, 0.1)' };
            case 'reviewed': return { color: 'var(--info)', bg: 'rgba(59, 130, 246, 0.1)' };
            case 'shortlisted': return { color: 'var(--primary)', bg: 'rgba(99, 102, 241, 0.1)' };
            case 'rejected': return { color: 'var(--danger)', bg: 'rgba(239, 68, 68, 0.1)' };
            case 'hired': return { color: 'var(--success)', bg: 'rgba(16, 185, 129, 0.1)' };
            default: return { color: 'var(--text-muted)', bg: 'var(--bg-tertiary)' };
        }
    };

    const getStatusText = (status) => {
        return status.charAt(0).toUpperCase() + status.slice(1);
    };

    return (
        <div className="py-4 fade-in" style={{ minHeight: '100vh', background: 'var(--bg-secondary)' }}>
            <div className="container">
                {/* Back Button */}
                <Link
                    to="/dashboard/seeker"
                    className="d-flex align-items-center gap-2 mb-4 text-decoration-none"
                    style={{ color: 'var(--text-secondary)' }}
                >
                    <ArrowLeft size={20} />
                    Back to Dashboard
                </Link>

                <div className="row justify-content-center">
                    <div className="col-lg-10">
                        <div className="card-custom">
                            <h2 className="fw-bold mb-4" style={{ color: 'var(--text-primary)' }}>
                                My Applications
                            </h2>

                            {applications.length > 0 ? (
                                <div className="d-flex flex-column gap-4">
                                    {applications.map(app => {
                                        const job = getJob(app.jobId);
                                        if (!job) return null;
                                        const statusStyle = getStatusColor(app.status);

                                        return (
                                            <div
                                                key={app.id}
                                                className="p-4 rounded-3 border"
                                                style={{
                                                    background: 'var(--bg-primary)',
                                                    borderColor: 'var(--border-color)'
                                                }}
                                            >
                                                <div className="row align-items-center">
                                                    <div className="col-md-7">
                                                        <div className="d-flex gap-3">
                                                            <div
                                                                className="company-logo"
                                                                style={{ width: '60px', height: '60px' }}
                                                            >
                                                                {job.companyLogo ? (
                                                                    <img src={job.companyLogo} alt={job.company} className="w-100 h-100 object-fit-cover rounded-3" />
                                                                ) : (
                                                                    <Building size={24} />
                                                                )}
                                                            </div>
                                                            <div>
                                                                <Link
                                                                    to={`/jobs/${job.id}`}
                                                                    className="fw-bold text-decoration-none h5 mb-1 d-block"
                                                                    style={{ color: 'var(--text-primary)' }}
                                                                >
                                                                    {job.title}
                                                                </Link>
                                                                <p className="mb-1" style={{ color: 'var(--text-secondary)' }}>
                                                                    {job.company}
                                                                </p>
                                                                <p className="mb-0 small" style={{ color: 'var(--text-muted)' }}>
                                                                    {job.location} • {job.type}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-3 mt-3 mt-md-0">
                                                        <div className="text-md-center">
                                                            <p className="small mb-1" style={{ color: 'var(--text-muted)' }}>Applied on</p>
                                                            <p className="fw-medium mb-0" style={{ color: 'var(--text-primary)' }}>
                                                                {formatDate(app.appliedAt)}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-2 mt-3 mt-md-0 text-md-end">
                                                        <span
                                                            className="badge-custom d-inline-flex align-items-center gap-1"
                                                            style={{
                                                                color: statusStyle.color,
                                                                background: statusStyle.bg
                                                            }}
                                                        >
                                                            {getStatusIcon(app.status)}
                                                            {getStatusText(app.status)}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Cover Letter Preview */}
                                                {app.coverLetter && (
                                                    <div className="mt-3 pt-3 border-top" style={{ borderColor: 'var(--border-color)' }}>
                                                        <p className="small mb-1 fw-medium" style={{ color: 'var(--text-secondary)' }}>
                                                            Cover Letter:
                                                        </p>
                                                        <p
                                                            className="small mb-0"
                                                            style={{
                                                                color: 'var(--text-muted)',
                                                                display: '-webkit-box',
                                                                WebkitLineClamp: 2,
                                                                WebkitBoxOrient: 'vertical',
                                                                overflow: 'hidden'
                                                            }}
                                                        >
                                                            {app.coverLetter}
                                                        </p>
                                                    </div>
                                                )}

                                                {/* Status Timeline */}
                                                {app.status !== 'pending' && (
                                                    <div className="mt-3 pt-3 border-top" style={{ borderColor: 'var(--border-color)' }}>
                                                        <div className="d-flex align-items-center gap-4">
                                                            <div className="d-flex align-items-center gap-2">
                                                                <CheckCircle size={16} style={{ color: 'var(--success)' }} />
                                                                <span className="small" style={{ color: 'var(--text-secondary)' }}>Applied</span>
                                                            </div>
                                                            <div className="flex-grow-1" style={{ height: '2px', background: 'var(--border-color)' }}></div>
                                                            <div className="d-flex align-items-center gap-2">
                                                                {app.status === 'reviewed' || app.status === 'shortlisted' || app.status === 'hired' || app.status === 'rejected' ? (
                                                                    <CheckCircle size={16} style={{ color: 'var(--success)' }} />
                                                                ) : (
                                                                    <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: '2px solid var(--border-color)' }}></div>
                                                                )}
                                                                <span className="small" style={{ color: 'var(--text-secondary)' }}>Reviewed</span>
                                                            </div>
                                                            <div className="flex-grow-1" style={{ height: '2px', background: 'var(--border-color)' }}></div>
                                                            <div className="d-flex align-items-center gap-2">
                                                                {app.status === 'shortlisted' || app.status === 'hired' ? (
                                                                    <CheckCircle size={16} style={{ color: 'var(--success)' }} />
                                                                ) : app.status === 'rejected' ? (
                                                                    <XCircle size={16} style={{ color: 'var(--danger)' }} />
                                                                ) : (
                                                                    <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: '2px solid var(--border-color)' }}></div>
                                                                )}
                                                                <span className="small" style={{ color: 'var(--text-secondary)' }}>
                                                                    {app.status === 'rejected' ? 'Rejected' : 'Decision'}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="empty-state text-center py-5">
                                    <FileText size={64} className="mb-3" style={{ color: 'var(--text-muted)' }} />
                                    <h5 className="fw-bold mb-2" style={{ color: 'var(--text-primary)' }}>No applications yet</h5>
                                    <p className="mb-4" style={{ color: 'var(--text-muted)' }}>
                                        You haven't applied to any jobs yet. Start exploring opportunities!
                                    </p>
                                    <Link to="/jobs" className="btn-primary-custom">
                                        Browse Jobs
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Applications;
