import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Briefcase, Grid, List, Search, MapPin, Filter, X, Loader2, AlertCircle } from 'lucide-react';
import { useJobs } from '../context/JobContext';
import JobCard from '../components/jobs/JobCard';

function Jobs() {
    const [searchParams] = useSearchParams();
    const {
        searchJobs,
        jobs,
        externalJobs,
        externalLoading,
        externalError,
        fetchExternalJobs
    } = useJobs();
    const [filteredJobs, setFilteredJobs] = useState([]);
    const [viewMode, setViewMode] = useState('grid');
    const [showMobileFilters, setShowMobileFilters] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);
    const [filters, setFilters] = useState({
        keyword: searchParams.get('keyword') || '',
        location: searchParams.get('location') || '',
        type: searchParams.get('type') || 'all',
        remote: false,
        salaryMin: '',
        salaryMax: ''
    });

    const jobTypes = ['all', 'Full-time', 'Part-time', 'Contract', 'Internship'];

    const salaryRanges = [
        { label: 'Any', min: '', max: '' },
        { label: '₹0 - ₹5L', min: 0, max: 500000 },
        { label: '₹5L - ₹10L', min: 500000, max: 1000000 },
        { label: '₹10L - ₹20L', min: 1000000, max: 2000000 },
        { label: '₹20L+', min: 2000000, max: '' }
    ];

    useEffect(() => {
        // On initial load, show local jobs
        const results = searchJobs(filters);
        setFilteredJobs(results);
    }, [jobs]); // eslint-disable-line react-hooks/exhaustive-deps

    useEffect(() => {
        // Update filters from URL params
        const newFilters = {
            ...filters,
            keyword: searchParams.get('keyword') || filters.keyword,
            location: searchParams.get('location') || filters.location,
            type: searchParams.get('type') || filters.type
        };
        setFilters(newFilters);
        const results = searchJobs(newFilters);
        setFilteredJobs(results);
    }, [searchParams]); // eslint-disable-line react-hooks/exhaustive-deps

    const handleSearch = async () => {
        // Only fetch from API when user explicitly searches
        if (filters.keyword || filters.location) {
            setHasSearched(true);
            await fetchExternalJobs(filters);
        } else {
            // No search criteria - show local jobs
            const results = searchJobs(filters);
            setFilteredJobs(results);
        }
    };

    const handleClearFilters = async () => {
        const clearedFilters = {
            keyword: '',
            location: '',
            type: 'all',
            remote: false,
            salaryMin: '',
            salaryMax: ''
        };
        setFilters(clearedFilters);
        setHasSearched(false);
        // Reset to show local jobs when filters are cleared
        const results = searchJobs(clearedFilters);
        setFilteredJobs(results);
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFilters(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSalaryChange = (range) => {
        setFilters(prev => ({
            ...prev,
            salaryMin: range.min,
            salaryMax: range.max
        }));
    };

    const activeFiltersCount = [
        filters.keyword,
        filters.location,
        filters.type !== 'all' && filters.type,
        filters.remote,
        filters.salaryMin || filters.salaryMax
    ].filter(Boolean).length;

    // Show API jobs if searched, otherwise show local jobs
    const currentJobs = hasSearched ? externalJobs : filteredJobs;
    const isLoading = hasSearched && externalLoading;

    return (
        <div className="py-4 fade-in" style={{ minHeight: '100vh', background: 'var(--bg-secondary)' }}>
            <div className="container">
                {/* Page Header */}
                <div className="mb-4">
                    <h1 className="fw-bold mb-2" style={{ color: 'var(--text-primary)' }}>Find Jobs</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        {currentJobs.length} jobs available
                    </p>
                </div>

                {/* Search Box - Full Width */}
                <div className="search-box mb-4">
                    <div className="row g-3 align-items-center">
                        <div className="col-12 col-md-5">
                            <div className="position-relative">
                                <Search
                                    className="position-absolute top-50 translate-middle-y"
                                    size={20}
                                    style={{ color: 'var(--text-muted)', left: '12px' }}
                                />
                                <input
                                    type="text"
                                    name="keyword"
                                    value={filters.keyword}
                                    onChange={handleInputChange}
                                    placeholder="Job title, keywords, or company"
                                    className="input-custom"
                                    style={{ paddingLeft: '40px' }}
                                />
                            </div>
                        </div>
                        <div className="col-12 col-md-4">
                            <div className="position-relative">
                                <MapPin
                                    className="position-absolute top-50 translate-middle-y"
                                    size={20}
                                    style={{ color: 'var(--text-muted)', left: '12px' }}
                                />
                                <input
                                    type="text"
                                    name="location"
                                    value={filters.location}
                                    onChange={handleInputChange}
                                    placeholder="City, state, or remote"
                                    className="input-custom"
                                    style={{ paddingLeft: '40px' }}
                                />
                            </div>
                        </div>
                        <div className="col-12 col-md-3">
                            <div className="d-flex gap-2">
                                <button onClick={handleSearch} className="btn-primary-custom flex-grow-1">
                                    <Search size={18} />
                                    Search
                                </button>
                                <button
                                    className="d-md-none btn-secondary-custom position-relative"
                                    onClick={() => setShowMobileFilters(true)}
                                    style={{ flexShrink: 0 }}
                                >
                                    <Filter size={18} />
                                    {activeFiltersCount > 0 && (
                                        <span
                                            className="position-absolute top-0 end-0 translate-middle badge rounded-pill"
                                            style={{ background: 'var(--primary)', fontSize: '0.65rem' }}
                                        >
                                            {activeFiltersCount}
                                        </span>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="row">
                    {/* Filters Sidebar */}
                    <div className="col-lg-3 mb-4 d-none d-lg-block">
                        <div className="filter-sidebar">
                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <h6 className="fw-bold mb-0" style={{ color: 'var(--text-primary)' }}>Filters</h6>
                                {activeFiltersCount > 0 && (
                                    <button
                                        onClick={handleClearFilters}
                                        className="btn btn-sm"
                                        style={{ color: 'var(--primary)', background: 'transparent', border: 'none' }}
                                    >
                                        Clear all
                                    </button>
                                )}
                            </div>

                            {/* Job Type */}
                            <div className="mb-4">
                                <h6 className="small fw-semibold mb-3" style={{ color: 'var(--text-secondary)' }}>Job Type</h6>
                                {jobTypes.map(type => (
                                    <div key={type} className="form-check mb-2">
                                        <input
                                            type="radio"
                                            id={`type-${type}`}
                                            name="type"
                                            value={type}
                                            checked={(filters.type || 'all') === type}
                                            onChange={handleInputChange}
                                            className="form-check-input"
                                            style={{ cursor: 'pointer' }}
                                        />
                                        <label
                                            htmlFor={`type-${type}`}
                                            className="form-check-label small"
                                            style={{ color: 'var(--text-secondary)', cursor: 'pointer' }}
                                        >
                                            {type === 'all' ? 'All Types' : type}
                                        </label>
                                    </div>
                                ))}
                            </div>

                            {/* Remote */}
                            <div className="mb-4">
                                <div className="form-check">
                                    <input
                                        type="checkbox"
                                        id="remote"
                                        name="remote"
                                        checked={filters.remote || false}
                                        onChange={handleInputChange}
                                        className="form-check-input"
                                        style={{ cursor: 'pointer' }}
                                    />
                                    <label
                                        htmlFor="remote"
                                        className="form-check-label small fw-medium"
                                        style={{ color: 'var(--text-secondary)', cursor: 'pointer' }}
                                    >
                                        Remote Only
                                    </label>
                                </div>
                            </div>

                            {/* Salary Range */}
                            <div className="mb-4">
                                <h6 className="small fw-semibold mb-3" style={{ color: 'var(--text-secondary)' }}>Salary Range</h6>
                                {salaryRanges.map((range, index) => (
                                    <div key={index} className="form-check mb-2">
                                        <input
                                            type="radio"
                                            id={`salary-${index}`}
                                            name="salary"
                                            checked={
                                                (filters.salaryMin === range.min || (!filters.salaryMin && !range.min)) &&
                                                (filters.salaryMax === range.max || (!filters.salaryMax && !range.max))
                                            }
                                            onChange={() => handleSalaryChange(range)}
                                            className="form-check-input"
                                            style={{ cursor: 'pointer' }}
                                        />
                                        <label
                                            htmlFor={`salary-${index}`}
                                            className="form-check-label small"
                                            style={{ color: 'var(--text-secondary)', cursor: 'pointer' }}
                                        >
                                            {range.label}
                                        </label>
                                    </div>
                                ))}
                            </div>

                            <button onClick={handleSearch} className="btn-primary-custom w-100">
                                Apply Filters
                            </button>
                        </div>
                    </div>

                    {/* Jobs List */}
                    <div className="col-lg-9">
                        {/* View Mode Toggle */}
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <p className="mb-0" style={{ color: 'var(--text-secondary)' }}>
                                Showing <strong>{currentJobs.length}</strong> {hasSearched ? 'search' : 'featured'} results
                            </p>
                            <div className="d-none d-md-flex gap-2">
                                <button
                                    onClick={() => setViewMode('grid')}
                                    className={`p-2 rounded-3 border-0 ${viewMode === 'grid' ? 'gradient-primary text-white' : ''}`}
                                    style={{
                                        background: viewMode === 'grid' ? undefined : 'var(--bg-primary)',
                                        cursor: 'pointer'
                                    }}
                                >
                                    <Grid size={20} />
                                </button>
                                <button
                                    onClick={() => setViewMode('list')}
                                    className={`p-2 rounded-3 border-0 ${viewMode === 'list' ? 'gradient-primary text-white' : ''}`}
                                    style={{
                                        background: viewMode === 'list' ? undefined : 'var(--bg-primary)',
                                        cursor: 'pointer'
                                    }}
                                >
                                    <List size={20} />
                                </button>
                            </div>
                        </div>

                        {/* Loading State */}
                        {isLoading ? (
                            <div className="empty-state card-custom">
                                <div className="empty-state-icon">
                                    <Loader2 size={64} style={{ color: 'var(--primary)' }} className="animate-spin" />
                                </div>
                                <h5 className="fw-bold mb-2" style={{ color: 'var(--text-primary)' }}>Fetching Real-Time Jobs</h5>
                                <p className="mb-0" style={{ color: 'var(--text-muted)' }}>
                                    Searching LinkedIn, Indeed, Glassdoor, and more...
                                </p>
                            </div>
                        ) : externalError && hasSearched ? (
                            /* Error State */
                            <div className="empty-state card-custom">
                                <div className="empty-state-icon">
                                    <AlertCircle size={64} style={{ color: 'var(--danger, #ef4444)' }} />
                                </div>
                                <h5 className="fw-bold mb-2" style={{ color: 'var(--text-primary)' }}>Unable to Load Jobs</h5>
                                <p className="mb-3" style={{ color: 'var(--text-muted)' }}>
                                    {externalError}
                                </p>
                                <div className="d-flex gap-2 justify-content-center flex-wrap">
                                    <button onClick={() => fetchExternalJobs(filters)} className="btn-primary-custom">
                                        Try Again
                                    </button>
                                    <button onClick={handleClearFilters} className="btn-secondary-custom">
                                        Clear Search
                                    </button>
                                </div>
                            </div>
                        ) : currentJobs.length > 0 ? (
                            /* Jobs Grid/List */
                            <div className={`row g-4 ${viewMode === 'list' ? 'row-cols-1' : 'row-cols-1 row-cols-md-2'}`}>
                                {currentJobs.map(job => (
                                    <div key={job.id} className="col">
                                        <JobCard job={job} />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            /* Empty State */
                            <div className="empty-state card-custom">
                                <div className="empty-state-icon">
                                    <Briefcase size={64} style={{ color: 'var(--text-muted)' }} />
                                </div>
                                <h5 className="fw-bold mb-2" style={{ color: 'var(--text-primary)' }}>No jobs found</h5>
                                <p className="mb-3" style={{ color: 'var(--text-muted)' }}>
                                    {hasSearched
                                        ? 'Try searching with different keywords or location.'
                                        : 'Enter a job title and location to search for jobs.'}
                                </p>
                                <div className="d-flex gap-2 justify-content-center flex-wrap">
                                    {hasSearched ? (
                                        <button onClick={handleClearFilters} className="btn-primary-custom">
                                            Clear Search
                                        </button>
                                    ) : (
                                        <button onClick={() => fetchExternalJobs(filters)} className="btn-primary-custom">
                                            Search Jobs
                                        </button>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Mobile Filters Modal */}
            {showMobileFilters && (
                <div className="modal-overlay" onClick={() => setShowMobileFilters(false)}>
                    <div
                        className="modal-content-custom"
                        style={{ maxWidth: '100%', margin: '0', height: '100vh', borderRadius: 0, overflowY: 'auto' }}
                        onClick={e => e.stopPropagation()}
                    >
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h5 className="mb-0 fw-bold" style={{ color: 'var(--text-primary)' }}>Filters</h5>
                            <button
                                onClick={() => setShowMobileFilters(false)}
                                className="p-2 rounded-circle border-0"
                                style={{ background: 'var(--bg-secondary)', cursor: 'pointer' }}
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Job Type */}
                        <div className="mb-4">
                            <h6 className="small fw-semibold mb-3" style={{ color: 'var(--text-secondary)' }}>Job Type</h6>
                            {jobTypes.map(type => (
                                <div key={type} className="form-check mb-2">
                                    <input
                                        type="radio"
                                        id={`mobile-type-${type}`}
                                        name="type"
                                        value={type}
                                        checked={(filters.type || 'all') === type}
                                        onChange={handleInputChange}
                                        className="form-check-input"
                                    />
                                    <label
                                        htmlFor={`mobile-type-${type}`}
                                        className="form-check-label small"
                                        style={{ color: 'var(--text-secondary)' }}
                                    >
                                        {type === 'all' ? 'All Types' : type}
                                    </label>
                                </div>
                            ))}
                        </div>

                        {/* Remote */}
                        <div className="mb-4">
                            <div className="form-check">
                                <input
                                    type="checkbox"
                                    id="mobile-remote"
                                    name="remote"
                                    checked={filters.remote || false}
                                    onChange={handleInputChange}
                                    className="form-check-input"
                                />
                                <label
                                    htmlFor="mobile-remote"
                                    className="form-check-label small fw-medium"
                                    style={{ color: 'var(--text-secondary)' }}
                                >
                                    Remote Only
                                </label>
                            </div>
                        </div>

                        {/* Salary Range */}
                        <div className="mb-4">
                            <h6 className="small fw-semibold mb-3" style={{ color: 'var(--text-secondary)' }}>Salary Range</h6>
                            {salaryRanges.map((range, index) => (
                                <div key={index} className="form-check mb-2">
                                    <input
                                        type="radio"
                                        id={`mobile-salary-${index}`}
                                        name="salary"
                                        checked={
                                            (filters.salaryMin === range.min || (!filters.salaryMin && !range.min)) &&
                                            (filters.salaryMax === range.max || (!filters.salaryMax && !range.max))
                                        }
                                        onChange={() => handleSalaryChange(range)}
                                        className="form-check-input"
                                    />
                                    <label
                                        htmlFor={`mobile-salary-${index}`}
                                        className="form-check-label small"
                                        style={{ color: 'var(--text-secondary)' }}
                                    >
                                        {range.label}
                                    </label>
                                </div>
                            ))}
                        </div>

                        <div className="d-flex gap-2 mt-4">
                            <button
                                onClick={() => { handleClearFilters(); setShowMobileFilters(false); }}
                                className="btn-secondary-custom flex-grow-1"
                            >
                                Clear All
                            </button>
                            <button
                                onClick={() => { handleSearch(); setShowMobileFilters(false); }}
                                className="btn-primary-custom flex-grow-1"
                            >
                                Apply Filters
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Jobs;
