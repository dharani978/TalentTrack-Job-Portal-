import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    Briefcase,
    Users,
    Eye,
    PlusCircle,
    ArrowRight,
    Edit,
    Trash2,
    Clock,
    CheckCircle,
    XCircle,
    TrendingUp,
    MoreVertical,
    FileText,
    Mail,
    Phone,
    MapPin,
    Download,
    ExternalLink,
    Star
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useJobs } from '../context/JobContext';
import { useToast } from '../context/ToastContext';
import Modal from '../components/common/Modal';

function EmployerDashboard() {
    const { user, getUserById } = useAuth();
    const { getEmployerJobs, getJobApplications, deleteJob, updateApplicationStatus, applications } = useJobs();
    const toast = useToast();
    const navigate = useNavigate();

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [jobToDelete, setJobToDelete] = useState(null);
    const [expandedJob, setExpandedJob] = useState(null);
    const [selectedApplicant, setSelectedApplicant] = useState(null);
    const [showApplicantModal, setShowApplicantModal] = useState(false);

    const employerJobs = getEmployerJobs(user?.id);

    // Get all applications for employer's jobs
    const allApplications = employerJobs.flatMap(job =>
        getJobApplications(job.id).map(app => ({ ...app, job }))
    );

    const totalApplications = allApplications.length;
    const pendingApplications = allApplications.filter(app => app.status === 'pending').length;
    const shortlistedApplications = allApplications.filter(app => app.status === 'shortlisted').length;
    const activeJobs = employerJobs.filter(job => job.status === 'active').length;

    const stats = [
        {
            label: 'Active Jobs',
            value: activeJobs,
            icon: Briefcase,
            color: 'gradient-primary'
        },
        {
            label: 'Total Applications',
            value: totalApplications,
            icon: Users,
            color: 'dashboard-stat secondary'
        },
        {
            label: 'Shortlisted',
            value: shortlistedApplications,
            icon: Star,
            color: 'dashboard-stat warning'
        },
        {
            label: 'Pending Review',
            value: pendingApplications,
            icon: Clock,
            color: 'dashboard-stat accent'
        }
    ];

    const handleDeleteClick = (job) => {
        setJobToDelete(job);
        setShowDeleteModal(true);
    };

    const handleConfirmDelete = () => {
        if (jobToDelete) {
            deleteJob(jobToDelete.id);
            toast.success('Job deleted successfully');
            setShowDeleteModal(false);
            setJobToDelete(null);
        }
    };

    const handleStatusChange = (applicationId, newStatus) => {
        updateApplicationStatus(applicationId, newStatus);
        toast.success(`Application ${newStatus}`);
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric'
        });
    };

    const getStatusBadge = (status) => {
        const statusConfig = {
            active: { color: 'var(--success)', bg: 'rgba(16, 185, 129, 0.1)' },
            closed: { color: 'var(--danger)', bg: 'rgba(239, 68, 68, 0.1)' }
        };
        const config = statusConfig[status] || statusConfig.active;
        return (
            <span
                className="badge-custom"
                style={{ color: config.color, background: config.bg }}
            >
                {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
        );
    };

    const handleViewApplicant = (application) => {
        const applicantProfile = getUserById(application.seekerId);
        setSelectedApplicant({
            ...application,
            profile: applicantProfile
        });
        setShowApplicantModal(true);
    };

    return (
        <div className="py-4 fade-in" style={{ minHeight: '100vh', background: 'var(--bg-secondary)' }}>
            <div className="container">
                {/* Header */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h1 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>
                            {user?.company} Dashboard
                        </h1>
                        <p className="mb-0" style={{ color: 'var(--text-secondary)' }}>
                            Manage your job listings and applications
                        </p>
                    </div>
                    <Link to="/post-job" className="btn-primary-custom d-none d-md-flex">
                        <PlusCircle size={18} />
                        Post New Job
                    </Link>
                </div>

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

                <div className="row g-4 align-items-start">
                    {/* Job Listings */}
                    <div className="col-lg-7">
                        <div className="card-custom">
                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <h5 className="fw-bold mb-0" style={{ color: 'var(--text-primary)' }}>
                                    Your Job Listings
                                </h5>
                                <Link to="/post-job" className="small d-flex align-items-center gap-1" style={{ color: 'var(--primary)' }}>
                                    <PlusCircle size={14} /> Add New
                                </Link>
                            </div>

                            {employerJobs.length > 0 ? (
                                <div className="d-flex flex-column gap-3">
                                    {employerJobs.map(job => {
                                        const jobApplications = getJobApplications(job.id);
                                        const isExpanded = expandedJob === job.id;
                                        return (
                                            <div key={job.id}>
                                                <div
                                                    className="p-3 rounded-3"
                                                    style={{ background: 'var(--bg-secondary)' }}
                                                >
                                                    <div className="d-flex justify-content-between align-items-start mb-2">
                                                        <div>
                                                            <Link
                                                                to={`/jobs/${job.id}`}
                                                                className="fw-semibold text-decoration-none"
                                                                style={{ color: 'var(--text-primary)' }}
                                                            >
                                                                {job.title}
                                                            </Link>
                                                            <p className="mb-0 small" style={{ color: 'var(--text-muted)' }}>
                                                                {job.location} • {job.type}
                                                            </p>
                                                        </div>
                                                        <div className="d-flex align-items-center gap-2">
                                                            {getStatusBadge(job.status)}
                                                            <div className="dropdown">
                                                                <button
                                                                    className="p-1 border-0 bg-transparent"
                                                                    data-bs-toggle="dropdown"
                                                                    style={{ cursor: 'pointer' }}
                                                                >
                                                                    <MoreVertical size={18} style={{ color: 'var(--text-muted)' }} />
                                                                </button>
                                                                <ul className="dropdown-menu dropdown-menu-end">
                                                                    <li>
                                                                        <button
                                                                            className="dropdown-item d-flex align-items-center gap-2"
                                                                            onClick={() => navigate(`/post-job?edit=${job.id}`)}
                                                                        >
                                                                            <Edit size={14} /> Edit
                                                                        </button>
                                                                    </li>
                                                                    <li>
                                                                        <button
                                                                            className="dropdown-item d-flex align-items-center gap-2 text-danger"
                                                                            onClick={() => handleDeleteClick(job)}
                                                                        >
                                                                            <Trash2 size={14} /> Delete
                                                                        </button>
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="d-flex justify-content-between align-items-center">
                                                        <div className="d-flex gap-3">
                                                            <span className="small" style={{ color: 'var(--text-secondary)' }}>
                                                                <Users size={14} className="me-1" />
                                                                {jobApplications.length} applications
                                                            </span>
                                                            <span className="small" style={{ color: 'var(--text-muted)' }}>
                                                                Posted {formatDate(job.postedAt)}
                                                            </span>
                                                        </div>
                                                        <button
                                                            onClick={() => setExpandedJob(isExpanded ? null : job.id)}
                                                            className="btn btn-sm"
                                                            style={{ color: 'var(--primary)', background: 'transparent' }}
                                                        >
                                                            {isExpanded ? 'Hide' : 'View'} Applications
                                                        </button>
                                                    </div>
                                                </div>

                                                {/* Expanded Applications */}
                                                {isExpanded && jobApplications.length > 0 && (
                                                    <div className="ms-4 mt-2 p-3 rounded-3 border-start border-3" style={{ borderColor: 'var(--primary)' }}>
                                                        {jobApplications.map(app => {
                                                            const applicant = getUserById(app.seekerId);
                                                            return (
                                                                <div
                                                                    key={app.id}
                                                                    className="d-flex justify-content-between align-items-center py-2"
                                                                >
                                                                    <div
                                                                        className="d-flex align-items-center gap-2"
                                                                        style={{ cursor: 'pointer' }}
                                                                        onClick={() => handleViewApplicant(app)}
                                                                    >
                                                                        <div
                                                                            className="avatar avatar-sm"
                                                                            style={{ width: '32px', height: '32px', fontSize: '0.75rem' }}
                                                                        >
                                                                            {applicant?.name?.charAt(0).toUpperCase() || 'A'}
                                                                        </div>
                                                                        <div>
                                                                            <p className="mb-0 fw-medium small" style={{ color: 'var(--text-primary)' }}>
                                                                                {applicant?.name || `Applicant #${app.seekerId}`}
                                                                            </p>
                                                                            <p className="mb-0 small" style={{ color: 'var(--text-muted)' }}>
                                                                                Applied {formatDate(app.appliedAt)}
                                                                            </p>
                                                                        </div>
                                                                    </div>
                                                                    <div className="d-flex gap-1">
                                                                        <button
                                                                            onClick={() => handleViewApplicant(app)}
                                                                            className="p-1 border-0 rounded"
                                                                            style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', cursor: 'pointer' }}
                                                                            title="View Profile"
                                                                        >
                                                                            <Eye size={16} />
                                                                        </button>
                                                                        <button
                                                                            onClick={() => handleStatusChange(app.id, 'shortlisted')}
                                                                            className="p-1 border-0 rounded"
                                                                            style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', cursor: 'pointer' }}
                                                                            title="Shortlist"
                                                                        >
                                                                            <CheckCircle size={16} />
                                                                        </button>
                                                                        <button
                                                                            onClick={() => handleStatusChange(app.id, 'rejected')}
                                                                            className="p-1 border-0 rounded"
                                                                            style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', cursor: 'pointer' }}
                                                                            title="Reject"
                                                                        >
                                                                            <XCircle size={16} />
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            );
                                                        })}
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="empty-state">
                                    <Briefcase size={48} className="mb-3" style={{ color: 'var(--text-muted)' }} />
                                    <h6 className="fw-bold mb-2" style={{ color: 'var(--text-primary)' }}>No jobs posted yet</h6>
                                    <p className="mb-3" style={{ color: 'var(--text-muted)' }}>
                                        Start attracting candidates by posting your first job
                                    </p>
                                    <Link to="/post-job" className="btn-primary-custom">
                                        <PlusCircle size={16} />
                                        Post Your First Job
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Recent Applications */}
                    <div className="col-lg-5">
                        <div className="card-custom">
                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <h5 className="fw-bold mb-0" style={{ color: 'var(--text-primary)' }}>
                                    Recent Applications
                                </h5>
                                {allApplications.length > 0 && (
                                    <span className="badge-custom badge-primary">
                                        {pendingApplications} new
                                    </span>
                                )}
                            </div>

                            {allApplications.length > 0 ? (
                                <div className="d-flex flex-column gap-3">
                                    {allApplications.slice(0, 6).map(app => (
                                        <div
                                            key={app.id}
                                            className="d-flex justify-content-between align-items-center p-2 rounded-3"
                                            style={{ background: 'var(--bg-secondary)' }}
                                        >
                                            <div className="d-flex align-items-center gap-2">
                                                <div
                                                    className="avatar avatar-sm"
                                                    style={{ width: '36px', height: '36px', fontSize: '0.875rem' }}
                                                >
                                                    A
                                                </div>
                                                <div>
                                                    <p className="mb-0 small fw-medium" style={{ color: 'var(--text-primary)' }}>
                                                        {app.job.title}
                                                    </p>
                                                    <p className="mb-0 small" style={{ color: 'var(--text-muted)' }}>
                                                        {formatDate(app.appliedAt)}
                                                    </p>
                                                </div>
                                            </div>
                                            <span
                                                className="badge-custom"
                                                style={{
                                                    color: app.status === 'pending' ? 'var(--warning)' :
                                                        app.status === 'shortlisted' ? 'var(--success)' :
                                                            app.status === 'rejected' ? 'var(--danger)' : 'var(--info)',
                                                    background: app.status === 'pending' ? 'rgba(245, 158, 11, 0.1)' :
                                                        app.status === 'shortlisted' ? 'rgba(16, 185, 129, 0.1)' :
                                                            app.status === 'rejected' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(59, 130, 246, 0.1)'
                                                }}
                                            >
                                                {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-center small mb-0" style={{ color: 'var(--text-muted)' }}>
                                    No applications yet. Applications will appear here when candidates apply.
                                </p>
                            )}
                        </div>

                        {/* Quick Actions */}
                        <div className="card-custom mt-4">
                            <h6 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>Quick Actions</h6>
                            <div className="d-flex flex-column gap-2">
                                <Link
                                    to="/post-job"
                                    className="d-flex align-items-center gap-2 p-2 rounded-3 text-decoration-none"
                                    style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
                                >
                                    <PlusCircle size={18} style={{ color: 'var(--primary)' }} />
                                    Post a New Job
                                    <ArrowRight size={14} className="ms-auto" />
                                </Link>
                                <Link
                                    to="/profile"
                                    className="d-flex align-items-center gap-2 p-2 rounded-3 text-decoration-none"
                                    style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
                                >
                                    <Edit size={18} style={{ color: 'var(--primary)' }} />
                                    Update Company Profile
                                    <ArrowRight size={14} className="ms-auto" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                title="Delete Job"
                size="sm"
            >
                <p style={{ color: 'var(--text-secondary)' }}>
                    Are you sure you want to delete "{jobToDelete?.title}"? This action cannot be undone and will remove all associated applications.
                </p>
                <div className="d-flex gap-3 justify-content-end mt-4">
                    <button
                        onClick={() => setShowDeleteModal(false)}
                        className="btn-secondary-custom"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleConfirmDelete}
                        className="btn-primary-custom"
                        style={{ background: 'var(--danger)' }}
                    >
                        Delete Job
                    </button>
                </div>
            </Modal>

            {/* Applicant Profile Modal */}
            <Modal
                isOpen={showApplicantModal}
                onClose={() => {
                    setShowApplicantModal(false);
                    setSelectedApplicant(null);
                }}
                title="Applicant Profile"
                size="lg"
            >
                {selectedApplicant && (
                    <div>
                        {/* Profile Header - Centered */}
                        <div className="d-flex flex-column align-items-center text-center mb-4 pb-3 border-bottom" style={{ borderColor: 'var(--border-color)' }}>
                            <div
                                className="avatar mb-3"
                                style={{ width: '80px', height: '80px', fontSize: '2rem' }}
                            >
                                {selectedApplicant.profile?.name?.charAt(0).toUpperCase() || 'A'}
                            </div>
                            <h4 className="mb-1 fw-bold" style={{ color: 'var(--text-primary)' }}>
                                {selectedApplicant.profile?.name || 'Unknown Applicant'}
                            </h4>
                            <p className="mb-0" style={{ color: 'var(--text-secondary)' }}>
                                {selectedApplicant.profile?.experience || 'Experience not specified'}
                            </p>
                        </div>

                        {/* Contact Info */}
                        <div className="mb-4">
                            <h6 className="fw-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
                                Contact Information
                            </h6>
                            <div className="d-flex flex-column gap-2">
                                {selectedApplicant.profile?.email && (
                                    <div className="d-flex align-items-center gap-2">
                                        <Mail size={16} style={{ color: 'var(--primary)' }} />
                                        <span style={{ color: 'var(--text-secondary)' }}>
                                            {selectedApplicant.profile.email}
                                        </span>
                                    </div>
                                )}
                                {selectedApplicant.profile?.phone && (
                                    <div className="d-flex align-items-center gap-2">
                                        <Phone size={16} style={{ color: 'var(--primary)' }} />
                                        <span style={{ color: 'var(--text-secondary)' }}>
                                            {selectedApplicant.profile.phone}
                                        </span>
                                    </div>
                                )}
                                {selectedApplicant.profile?.location && (
                                    <div className="d-flex align-items-center gap-2">
                                        <MapPin size={16} style={{ color: 'var(--primary)' }} />
                                        <span style={{ color: 'var(--text-secondary)' }}>
                                            {selectedApplicant.profile.location}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Skills */}
                        {selectedApplicant.profile?.skills && selectedApplicant.profile.skills.length > 0 && (
                            <div className="mb-4">
                                <h6 className="fw-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
                                    Skills
                                </h6>
                                <div className="d-flex flex-wrap gap-2">
                                    {selectedApplicant.profile.skills.map((skill, index) => (
                                        <span key={index} className="chip">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Bio */}
                        {selectedApplicant.profile?.bio && (
                            <div className="mb-4">
                                <h6 className="fw-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
                                    About
                                </h6>
                                <p className="mb-0" style={{ color: 'var(--text-secondary)' }}>
                                    {selectedApplicant.profile.bio}
                                </p>
                            </div>
                        )}

                        {/* Cover Letter */}
                        {selectedApplicant.coverLetter && (
                            <div className="mb-4">
                                <h6 className="fw-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
                                    Cover Letter
                                </h6>
                                <div
                                    className="p-3 rounded-3"
                                    style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
                                >
                                    {selectedApplicant.coverLetter}
                                </div>
                            </div>
                        )}

                        {/* Resume */}
                        <div className="mb-4">
                            <h6 className="fw-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
                                Resume
                            </h6>
                            {(() => {
                                const resumeUrl = selectedApplicant.resume || selectedApplicant.profile?.resume;
                                if (resumeUrl) {
                                    // Check if it's a base64 data URL
                                    const isDataUrl = resumeUrl.startsWith('data:');
                                    return (
                                        <div className="d-flex flex-column gap-2">
                                            {isDataUrl ? (
                                                <a
                                                    href={resumeUrl}
                                                    download={`${selectedApplicant.profile?.name || 'applicant'}_resume.pdf`}
                                                    className="btn-secondary-custom d-inline-flex align-items-center gap-2"
                                                    style={{ width: 'fit-content' }}
                                                >
                                                    <Download size={16} />
                                                    Download Resume
                                                </a>
                                            ) : (
                                                <a
                                                    href={resumeUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="btn-secondary-custom d-inline-flex align-items-center gap-2"
                                                    style={{ width: 'fit-content' }}
                                                >
                                                    <FileText size={16} />
                                                    View Resume
                                                    <ExternalLink size={14} />
                                                </a>
                                            )}
                                        </div>
                                    );
                                }
                                return (
                                    <p className="mb-0 small" style={{ color: 'var(--text-muted)' }}>
                                        No resume uploaded
                                    </p>
                                );
                            })()}
                        </div>

                        {/* Application Status */}
                        <div className="pt-3 border-top" style={{ borderColor: 'var(--border-color)' }}>
                            <span className="small" style={{ color: 'var(--text-muted)' }}>
                                Applied {formatDate(selectedApplicant.appliedAt)}
                            </span>
                            <span
                                className="badge-custom ms-2"
                                style={{
                                    color: selectedApplicant.status === 'pending' ? 'var(--warning)' :
                                        selectedApplicant.status === 'shortlisted' ? 'var(--success)' :
                                            selectedApplicant.status === 'rejected' ? 'var(--danger)' : 'var(--info)',
                                    background: selectedApplicant.status === 'pending' ? 'rgba(245, 158, 11, 0.1)' :
                                        selectedApplicant.status === 'shortlisted' ? 'rgba(16, 185, 129, 0.1)' :
                                            selectedApplicant.status === 'rejected' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(59, 130, 246, 0.1)'
                                }}
                            >
                                {selectedApplicant.status.charAt(0).toUpperCase() + selectedApplicant.status.slice(1)}
                            </span>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}

export default EmployerDashboard;
