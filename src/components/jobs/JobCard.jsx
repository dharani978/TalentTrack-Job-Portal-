import { Link } from 'react-router-dom';
import { MapPin, Clock, IndianRupee, Bookmark, BookmarkCheck, Building, Briefcase, ExternalLink } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useJobs } from '../../context/JobContext';

function JobCard({ job, showActions = true }) {
    const { isAuthenticated, isSeeker } = useAuth();
    const { saveJob, isJobSaved, hasApplied } = useJobs();

    // Strip HTML tags from description
    const stripHtml = (html) => {
        if (!html) return '';
        // Create a temporary div and set innerHTML to get text content
        const tmp = document.createElement('div');
        tmp.innerHTML = html;
        return tmp.textContent || tmp.innerText || '';
    };

    const formatSalary = (min, max) => {
        if (min === null && max === null) {
            return 'Not disclosed';
        }
        if (min === null || max === null) {
            const value = min || max;
            if (value >= 100000) {
                return `₹${(value / 100000).toFixed(1)}L/year`;
            }
            return `₹${value.toLocaleString('en-IN')}`;
        }
        if (min >= 100000) {
            return `₹${(min / 100000).toFixed(1)}L - ₹${(max / 100000).toFixed(1)}L/year`;
        }
        if (min >= 1000) {
            return `₹${(min / 1000).toFixed(0)}k - ₹${(max / 1000).toFixed(0)}k`;
        }
        return `₹${min} - ₹${max}/hr`;
    };

    const formatDate = (date) => {
        const diff = Date.now() - new Date(date).getTime();
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        if (days === 0) return 'Today';
        if (days === 1) return 'Yesterday';
        if (days < 7) return `${days} days ago`;
        if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
        return `${Math.floor(days / 30)} months ago`;
    };

    const getTypeColor = (type) => {
        switch (type) {
            case 'Full-time': return 'badge-primary';
            case 'Part-time': return 'badge-warning';
            case 'Contract': return 'badge-success';
            case 'Internship': return 'badge-danger';
            default: return 'badge-primary';
        }
    };

    const handleSave = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!job.isExternal) {
            saveJob(job.id);
        }
    };

    const handleExternalApply = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (job.applyUrl) {
            window.open(job.applyUrl, '_blank', 'noopener,noreferrer');
        }
    };

    const isSaved = !job.isExternal && isJobSaved(job.id);
    const applied = !job.isExternal && hasApplied(job.id);

    // Source badge color mapping
    const getSourceColor = (source) => {
        const colors = {
            'LinkedIn': '#0A66C2',
            'Indeed': '#003A9B',
            'Glassdoor': '#0CAA41',
            'ZipRecruiter': '#22A562',
            'Monster': '#6E45A5'
        };
        return colors[source] || 'var(--primary)';
    };

    return (
        <div className="job-card fade-in">
            <div className="d-flex justify-content-between align-items-start mb-3">
                <div className="d-flex gap-3">
                    <div className="company-logo">
                        {job.companyLogo ? (
                            <img src={job.companyLogo} alt={job.company} className="w-100 h-100 object-fit-cover rounded-3" />
                        ) : (
                            <Building size={24} />
                        )}
                    </div>
                    <div>
                        <Link
                            to={`/jobs/${job.id}`}
                            className="text-decoration-none"
                        >
                            <h5 className="mb-1 fw-bold" style={{ color: 'var(--text-primary)' }}>
                                {job.title}
                            </h5>
                        </Link>
                        <p className="mb-0" style={{ color: 'var(--text-secondary)' }}>
                            {job.company}
                        </p>
                    </div>
                </div>
                {showActions && isAuthenticated && isSeeker && (
                    <button
                        onClick={handleSave}
                        className="p-2 rounded-3 border-0 transition-all"
                        style={{
                            background: isSaved ? 'rgba(99, 102, 241, 0.1)' : 'var(--bg-secondary)',
                            cursor: 'pointer',
                            color: isSaved ? 'var(--primary)' : 'var(--text-secondary)'
                        }}
                    >
                        {isSaved ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
                    </button>
                )}
            </div>

            <div className="d-flex flex-wrap gap-2 mb-3">
                <span className={`badge-custom ${getTypeColor(job.type)}`}>
                    <Briefcase size={12} />
                    {job.type}
                </span>
                {job.remote && (
                    <span className="badge-custom badge-success">
                        Remote
                    </span>
                )}
                {applied && (
                    <span className="badge-custom badge-primary">
                        Applied
                    </span>
                )}
                {/* External Job Source Badge */}
                {job.isExternal && job.source && (
                    <span
                        className="badge-custom d-flex align-items-center gap-1"
                        style={{
                            background: `${getSourceColor(job.source)}15`,
                            color: getSourceColor(job.source),
                            border: `1px solid ${getSourceColor(job.source)}30`
                        }}
                    >
                        <ExternalLink size={10} />
                        via {job.source}
                    </span>
                )}
            </div>

            <div className="d-flex flex-wrap gap-3 mb-3" style={{ color: 'var(--text-muted)' }}>
                <span className="d-flex align-items-center gap-1 small">
                    <MapPin size={14} />
                    {job.location}
                </span>
                <span className="d-flex align-items-center gap-1 small">
                    <IndianRupee size={14} />
                    {formatSalary(job.salaryMin, job.salaryMax)}
                </span>
                <span className="d-flex align-items-center gap-1 small">
                    <Clock size={14} />
                    {formatDate(job.postedAt)}
                </span>
            </div>

            {job.skills && job.skills.length > 0 && (
                <div className="d-flex flex-wrap gap-2 mb-3">
                    {job.skills.slice(0, 4).map((skill, index) => (
                        <span key={index} className="chip">
                            {skill}
                        </span>
                    ))}
                    {job.skills.length > 4 && (
                        <span className="chip">+{job.skills.length - 4} more</span>
                    )}
                </div>
            )}

            <p
                className="mb-3 small"
                style={{
                    color: 'var(--text-secondary)',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    flexGrow: 1
                }}
            >
                {stripHtml(job.description)}
            </p>

            <div className="d-flex justify-content-between align-items-center mt-auto pt-3 border-top" style={{ borderColor: 'var(--border-color)' }}>
                {job.isExternal ? (
                    /* External Job Actions */
                    <>
                        {job.jobUrl ? (
                            <a
                                href={job.jobUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-secondary-custom py-2 px-3 text-decoration-none d-flex align-items-center gap-1"
                                style={{ fontSize: '0.875rem' }}
                            >
                                View Details
                                <ExternalLink size={14} />
                            </a>
                        ) : (
                            <span className="text-muted small">External Job</span>
                        )}
                        {job.applyUrl && (
                            <button
                                onClick={handleExternalApply}
                                className="btn-primary-custom py-2 px-3 d-flex align-items-center gap-1"
                                style={{ fontSize: '0.875rem' }}
                            >
                                Apply
                                <ExternalLink size={14} />
                            </button>
                        )}
                    </>
                ) : (
                    /* Local Job Actions */
                    <>
                        <Link
                            to={`/jobs/${job.id}`}
                            className="btn-secondary-custom py-2 px-3 text-decoration-none"
                            style={{ fontSize: '0.875rem' }}
                        >
                            View Details
                        </Link>
                        {showActions && isAuthenticated && isSeeker && !applied && (
                            <Link
                                to={`/jobs/${job.id}`}
                                state={{ openApply: true }}
                                className="btn-primary-custom py-2 px-3 text-decoration-none"
                                style={{ fontSize: '0.875rem' }}
                            >
                                Apply Now
                            </Link>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}

export default JobCard;
