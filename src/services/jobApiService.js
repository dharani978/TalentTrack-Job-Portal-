/**
 * JSearch API Service
 * Fetches real-time job listings from JSearch API (via RapidAPI)
 * Aggregates jobs from LinkedIn, Indeed, Glassdoor, ZipRecruiter, and more
 */

const RAPIDAPI_KEY = import.meta.env.VITE_RAPIDAPI_KEY;
const RAPIDAPI_HOST = 'jsearch.p.rapidapi.com';
const BASE_URL = 'https://jsearch.p.rapidapi.com';

// Cache configuration
const CACHE_KEY = 'jsearch_cache';
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

/**
 * Get cached data if not expired
 */
function getCached(key) {
    try {
        const cached = sessionStorage.getItem(`${CACHE_KEY}_${key}`);
        if (cached) {
            const { data, timestamp } = JSON.parse(cached);
            if (Date.now() - timestamp < CACHE_DURATION) {
                return data;
            }
        }
    } catch {
        return null;
    }
    return null;
}

/**
 * Set cache with timestamp
 */
function setCache(key, data) {
    try {
        sessionStorage.setItem(`${CACHE_KEY}_${key}`, JSON.stringify({
            data,
            timestamp: Date.now()
        }));
    } catch {
        // Ignore cache errors
    }
}

/**
 * Transform JSearch job data to match our app's job schema
 */
function transformJob(job) {
    return {
        id: job.job_id || `ext_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        employerId: 'external',
        title: job.job_title || 'Untitled Position',
        company: job.employer_name || 'Unknown Company',
        companyLogo: job.employer_logo || null,
        description: job.job_description || 'No description available',
        qualifications: job.job_required_skills || [],
        responsibilities: job.job_highlights?.Responsibilities || [],
        location: formatLocation(job),
        type: mapEmploymentType(job.job_employment_type),
        salaryMin: job.job_min_salary || null,
        salaryMax: job.job_max_salary || null,
        postedAt: job.job_posted_at_datetime_utc || new Date().toISOString(),
        deadline: null,
        status: 'active',
        remote: job.job_is_remote || false,
        skills: job.job_required_skills || [],
        // External job specific fields
        isExternal: true,
        source: getSource(job),
        applyUrl: job.job_apply_link || null,
        jobUrl: job.job_google_link || job.job_apply_link || null,
        publisher: job.job_publisher || 'Unknown'
    };
}

/**
 * Format location from job data
 */
function formatLocation(job) {
    const parts = [];
    if (job.job_city) parts.push(job.job_city);
    if (job.job_state) parts.push(job.job_state);
    if (job.job_country && job.job_country !== 'US') parts.push(job.job_country);

    if (parts.length === 0) {
        return job.job_is_remote ? 'Remote' : 'Location not specified';
    }

    return parts.join(', ');
}

/**
 * Map employment type to our schema
 */
function mapEmploymentType(type) {
    const typeMap = {
        'FULLTIME': 'Full-time',
        'PARTTIME': 'Part-time',
        'CONTRACTOR': 'Contract',
        'INTERN': 'Internship',
        'TEMPORARY': 'Contract'
    };
    return typeMap[type] || 'Full-time';
}

/**
 * Get friendly source name from job data
 */
function getSource(job) {
    const publisher = (job.job_publisher || '').toLowerCase();

    if (publisher.includes('linkedin')) return 'LinkedIn';
    if (publisher.includes('indeed')) return 'Indeed';
    if (publisher.includes('glassdoor')) return 'Glassdoor';
    if (publisher.includes('ziprecruiter')) return 'ZipRecruiter';
    if (publisher.includes('monster')) return 'Monster';

    return job.job_publisher || 'JSearch';
}

/**
 * Search for jobs using JSearch API (with Remotive fallback)
 * @param {Object} params - Search parameters
 * @param {string} params.query - Job title, keywords, or company
 * @param {string} params.location - Location (city, state, or country)
 * @param {number} params.page - Page number (1-indexed)
 * @param {number} params.numPages - Number of pages to fetch (max 10)
 * @param {string} params.datePosted - Filter by date: 'all', 'today', '3days', 'week', 'month'
 * @param {boolean} params.remoteOnly - Filter for remote jobs only
 * @param {string} params.employmentType - Filter by type: 'FULLTIME', 'PARTTIME', 'CONTRACTOR', 'INTERN'
 * @returns {Promise<{jobs: Array, total: number, error: string|null}>}
 */
export async function searchJobs({
    query = 'developer',
    location = 'India',
    page = 1,
    numPages = 1,
    datePosted = 'all',
    remoteOnly = false,
    employmentType = null
} = {}) {
    // If no RapidAPI key, use free Remotive API
    if (!RAPIDAPI_KEY) {
        return searchRemotiveJobs({ query, category: null });
    }

    // Create cache key from search params
    const cacheKey = JSON.stringify({ query, location, page, datePosted, remoteOnly, employmentType });

    // Check cache first
    const cached = getCached(cacheKey);
    if (cached) {
        return cached;
    }

    try {
        const params = new URLSearchParams({
            query: `${query} in ${location}`,
            page: page.toString(),
            num_pages: numPages.toString(),
            date_posted: datePosted
        });

        if (remoteOnly) {
            params.append('remote_jobs_only', 'true');
        }

        if (employmentType) {
            params.append('employment_types', employmentType);
        }

        const response = await fetch(`${BASE_URL}/search?${params.toString()}`, {
            method: 'GET',
            headers: {
                'x-rapidapi-key': RAPIDAPI_KEY,
                'x-rapidapi-host': RAPIDAPI_HOST
            }
        });

        if (!response.ok) {
            if (response.status === 401) {
                throw new Error('Invalid API key. Please check your VITE_RAPIDAPI_KEY.');
            }
            if (response.status === 429) {
                throw new Error('API rate limit exceeded. Please try again later.');
            }
            throw new Error(`API request failed with status ${response.status}`);
        }

        const data = await response.json();

        if (data.status !== 'OK') {
            throw new Error(data.message || 'Failed to fetch jobs');
        }

        const jobs = (data.data || []).map(transformJob);

        const result = {
            jobs,
            total: jobs.length,
            error: null
        };

        // Cache the results
        setCache(cacheKey, result);

        return result;

    } catch (error) {
        console.error('JSearch API Error:', error);
        return {
            jobs: [],
            total: 0,
            error: error.message || 'Failed to fetch jobs. Please try again.'
        };
    }
}

/**
 * Search for remote jobs using FREE Remotive API (no API key required)
 * @param {Object} params - Search parameters
 * @param {string} params.query - Search keyword
 * @param {string} params.category - Job category
 * @returns {Promise<{jobs: Array, total: number, error: string|null}>}
 */
async function searchRemotiveJobs({ query = '', category = null } = {}) {
    const cacheKey = `remotive_${query}_${category}`;

    // Check cache first
    const cached = getCached(cacheKey);
    if (cached) {
        return cached;
    }

    try {
        let url = 'https://remotive.com/api/remote-jobs';
        const params = new URLSearchParams();

        if (query) {
            params.append('search', query);
        }
        if (category) {
            params.append('category', category);
        }

        if (params.toString()) {
            url += `?${params.toString()}`;
        }

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('Failed to fetch jobs from Remotive');
        }

        const data = await response.json();

        // Transform Remotive jobs to match our schema
        const jobs = (data.jobs || []).slice(0, 20).map(job => ({
            id: `remotive_${job.id}`,
            employerId: 'external',
            title: job.title || 'Untitled Position',
            company: job.company_name || 'Unknown Company',
            companyLogo: job.company_logo || null,
            description: job.description || 'No description available',
            qualifications: [],
            responsibilities: [],
            location: job.candidate_required_location || 'Remote',
            type: mapRemotiveJobType(job.job_type),
            salaryMin: null,
            salaryMax: null,
            postedAt: job.publication_date || new Date().toISOString(),
            deadline: null,
            status: 'active',
            remote: true,
            skills: job.tags || [],
            isExternal: true,
            source: 'Remotive',
            applyUrl: job.url || null,
            jobUrl: job.url || null,
            publisher: 'Remotive'
        }));

        const result = {
            jobs,
            total: jobs.length,
            error: null
        };

        setCache(cacheKey, result);
        return result;

    } catch (error) {
        console.error('Remotive API Error:', error);
        return {
            jobs: [],
            total: 0,
            error: error.message || 'Failed to fetch remote jobs.'
        };
    }
}

/**
 * Map Remotive job type to our schema
 */
function mapRemotiveJobType(type) {
    const typeMap = {
        'full_time': 'Full-time',
        'part_time': 'Part-time',
        'contract': 'Contract',
        'freelance': 'Contract',
        'internship': 'Internship'
    };
    return typeMap[type] || 'Full-time';
}

/**
 * Get details for a specific job
 * @param {string} jobId - The job ID from JSearch
 * @returns {Promise<{job: Object|null, error: string|null}>}
 */
export async function getJobDetails(jobId) {
    if (!RAPIDAPI_KEY) {
        return {
            job: null,
            error: 'API key not configured.'
        };
    }

    // Check cache
    const cacheKey = `job_${jobId}`;
    const cached = getCached(cacheKey);
    if (cached) {
        return cached;
    }

    try {
        const response = await fetch(`${BASE_URL}/job-details?job_id=${encodeURIComponent(jobId)}`, {
            method: 'GET',
            headers: {
                'x-rapidapi-key': RAPIDAPI_KEY,
                'x-rapidapi-host': RAPIDAPI_HOST
            }
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch job details`);
        }

        const data = await response.json();

        if (data.status !== 'OK' || !data.data || data.data.length === 0) {
            throw new Error('Job not found');
        }

        const job = transformJob(data.data[0]);

        const result = { job, error: null };
        setCache(cacheKey, result);

        return result;

    } catch (error) {
        console.error('JSearch Job Details Error:', error);
        return {
            job: null,
            error: error.message
        };
    }
}

/**
 * Get estimated salary for a job title and location
 * @param {string} jobTitle - Job title
 * @param {string} location - Location
 * @returns {Promise<{salary: Object|null, error: string|null}>}
 */
export async function getEstimatedSalary(jobTitle, location) {
    if (!RAPIDAPI_KEY) {
        return { salary: null, error: 'API key not configured.' };
    }

    try {
        const params = new URLSearchParams({
            job_title: jobTitle,
            location: location,
            radius: '100'
        });

        const response = await fetch(`${BASE_URL}/estimated-salary?${params.toString()}`, {
            method: 'GET',
            headers: {
                'x-rapidapi-key': RAPIDAPI_KEY,
                'x-rapidapi-host': RAPIDAPI_HOST
            }
        });

        if (!response.ok) {
            throw new Error('Failed to fetch salary data');
        }

        const data = await response.json();

        if (data.status !== 'OK' || !data.data || data.data.length === 0) {
            return { salary: null, error: 'Salary data not available' };
        }

        return {
            salary: {
                min: data.data[0].min_salary,
                max: data.data[0].max_salary,
                median: data.data[0].median_salary,
                currency: data.data[0].salary_currency || 'USD'
            },
            error: null
        };

    } catch (error) {
        return { salary: null, error: error.message };
    }
}

export default {
    searchJobs,
    getJobDetails,
    getEstimatedSalary
};
