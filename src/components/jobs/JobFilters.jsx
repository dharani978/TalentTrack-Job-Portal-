import { Search, MapPin, Filter, X } from 'lucide-react';
import { useState } from 'react';

function JobFilters({ filters, onFilterChange, onSearch, onClear }) {
    const [showMobileFilters, setShowMobileFilters] = useState(false);

    const jobTypes = ['all', 'Full-time', 'Part-time', 'Contract', 'Internship'];

    const salaryRanges = [
        { label: 'Any', min: '', max: '' },
        { label: '$0 - $50k', min: 0, max: 50000 },
        { label: '$50k - $100k', min: 50000, max: 100000 },
        { label: '$100k - $150k', min: 100000, max: 150000 },
        { label: '$150k+', min: 150000, max: '' }
    ];

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        onFilterChange({
            ...filters,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleSalaryChange = (range) => {
        onFilterChange({
            ...filters,
            salaryMin: range.min,
            salaryMax: range.max
        });
    };

    const activeFiltersCount = [
        filters.keyword,
        filters.location,
        filters.type !== 'all' && filters.type,
        filters.remote,
        filters.salaryMin || filters.salaryMax
    ].filter(Boolean).length;

    return (
        <>
            {/* Search Bar */}
            <div className="search-box mb-4">
                <div className="row g-3">
                    <div className="col-md-5">
                        <div className="position-relative">
                            <Search
                                className="position-absolute top-50 translate-middle-y ms-3"
                                size={20}
                                style={{ color: 'var(--text-muted)' }}
                            />
                            <input
                                type="text"
                                name="keyword"
                                value={filters.keyword || ''}
                                onChange={handleInputChange}
                                placeholder="Job title, keywords, or company"
                                className="input-custom ps-5"
                            />
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="position-relative">
                            <MapPin
                                className="position-absolute top-50 translate-middle-y ms-3"
                                size={20}
                                style={{ color: 'var(--text-muted)' }}
                            />
                            <input
                                type="text"
                                name="location"
                                value={filters.location || ''}
                                onChange={handleInputChange}
                                placeholder="City, state, or remote"
                                className="input-custom ps-5"
                            />
                        </div>
                    </div>
                    <div className="col-md-3 d-flex gap-2">
                        <button onClick={onSearch} className="btn-primary-custom flex-grow-1">
                            <Search size={18} />
                            Search
                        </button>
                        <button
                            className="d-md-none btn-secondary-custom position-relative"
                            onClick={() => setShowMobileFilters(true)}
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

            {/* Desktop Filters Sidebar */}
            <div className="d-none d-md-block filter-sidebar">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h6 className="fw-bold mb-0" style={{ color: 'var(--text-primary)' }}>Filters</h6>
                    {activeFiltersCount > 0 && (
                        <button
                            onClick={onClear}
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

                <button onClick={onSearch} className="btn-primary-custom w-100">
                    Apply Filters
                </button>
            </div>

            {/* Mobile Filters Modal */}
            {showMobileFilters && (
                <div className="modal-overlay d-md-none" onClick={() => setShowMobileFilters(false)}>
                    <div
                        className="modal-content-custom"
                        style={{ maxWidth: '100%', margin: '0', height: '100vh', borderRadius: 0 }}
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

                        <div className="d-flex gap-2 mt-auto">
                            <button
                                onClick={() => { onClear(); setShowMobileFilters(false); }}
                                className="btn-secondary-custom flex-grow-1"
                            >
                                Clear All
                            </button>
                            <button
                                onClick={() => { onSearch(); setShowMobileFilters(false); }}
                                className="btn-primary-custom flex-grow-1"
                            >
                                Apply Filters
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default JobFilters;
