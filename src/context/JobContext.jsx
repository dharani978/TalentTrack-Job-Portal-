import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';
import { searchJobs as searchExternalJobs, getJobDetails as getExternalJobDetails } from '../services/jobApiService';

const JobContext = createContext(null);

// Sample job listings
const sampleJobs = [
    {
        id: '1',
        employerId: '2',
        title: 'Senior React Developer',
        company: 'TechCorp India',
        companyLogo: null,
        description: 'We are looking for an experienced React developer to join our growing team. You will be responsible for building and maintaining our web applications using React, Redux, and modern JavaScript.',
        qualifications: ['5+ years of React experience', 'Strong TypeScript skills', 'Experience with state management', 'Knowledge of testing frameworks'],
        responsibilities: ['Build and maintain React applications', 'Code review and mentoring', 'Collaborate with design team', 'Optimize application performance'],
        location: 'Bangalore, Karnataka',
        type: 'Full-time',
        salaryMin: 1500000,
        salaryMax: 2500000,
        postedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'active',
        remote: true,
        skills: ['React', 'TypeScript', 'Redux', 'Node.js']
    },
    {
        id: '2',
        employerId: '2',
        title: 'UI/UX Designer',
        company: 'TechCorp India',
        companyLogo: null,
        description: 'Join our design team to create beautiful and intuitive user experiences. Work closely with product and engineering teams to deliver world-class products.',
        qualifications: ['3+ years of UI/UX design experience', 'Proficiency in Figma', 'Strong portfolio', 'Understanding of web technologies'],
        responsibilities: ['Create wireframes and prototypes', 'Conduct user research', 'Design system maintenance', 'Collaborate with developers'],
        location: 'Mumbai, Maharashtra',
        type: 'Full-time',
        salaryMin: 800000,
        salaryMax: 1400000,
        postedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        deadline: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'active',
        remote: false,
        skills: ['Figma', 'Adobe XD', 'Sketch', 'Prototyping']
    },
    {
        id: '3',
        employerId: '2',
        title: 'Backend Engineer',
        company: 'TechCorp India',
        companyLogo: null,
        description: 'Looking for a skilled backend engineer to build scalable APIs and services. Experience with cloud infrastructure and microservices architecture is a plus.',
        qualifications: ['4+ years backend development', 'Python or Node.js expertise', 'Database design experience', 'Cloud platform experience'],
        responsibilities: ['Design and build APIs', 'Database optimization', 'System architecture', 'DevOps collaboration'],
        location: 'Hyderabad, Telangana',
        type: 'Full-time',
        salaryMin: 1200000,
        salaryMax: 2000000,
        postedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        deadline: new Date(Date.now() + 28 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'active',
        remote: true,
        skills: ['Python', 'Node.js', 'PostgreSQL', 'AWS']
    },
    {
        id: '4',
        employerId: '2',
        title: 'Product Manager',
        company: 'TechCorp India',
        companyLogo: null,
        description: 'We need a strategic product manager to drive our product roadmap and work cross-functionally with engineering, design, and marketing teams.',
        qualifications: ['5+ years product management', 'Technical background preferred', 'Strong analytical skills', 'Excellent communication'],
        responsibilities: ['Define product strategy', 'Manage product backlog', 'Stakeholder management', 'Data-driven decision making'],
        location: 'Remote',
        type: 'Full-time',
        salaryMin: 1800000,
        salaryMax: 2800000,
        postedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        deadline: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'active',
        remote: true,
        skills: ['Agile', 'Jira', 'Data Analysis', 'Strategy']
    },
    {
        id: '5',
        employerId: '2',
        title: 'DevOps Engineer',
        company: 'TechCorp India',
        companyLogo: null,
        description: 'Join our infrastructure team to build and maintain our cloud infrastructure. Experience with Kubernetes and CI/CD pipelines is essential.',
        qualifications: ['3+ years DevOps experience', 'Kubernetes expertise', 'CI/CD pipeline experience', 'Infrastructure as Code'],
        responsibilities: ['Manage cloud infrastructure', 'Build CI/CD pipelines', 'Monitor system health', 'Security implementation'],
        location: 'Pune, Maharashtra',
        type: 'Contract',
        salaryMin: 1000000,
        salaryMax: 1800000,
        postedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        deadline: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'active',
        remote: true,
        skills: ['Kubernetes', 'Docker', 'Terraform', 'AWS']
    },
    {
        id: '6',
        employerId: '2',
        title: 'Marketing Intern',
        company: 'TechCorp India',
        companyLogo: null,
        description: 'Great opportunity for students to gain hands-on marketing experience. Learn about digital marketing, content creation, and analytics.',
        qualifications: ['Currently enrolled in college', 'Interest in marketing', 'Strong writing skills', 'Social media savvy'],
        responsibilities: ['Content creation', 'Social media management', 'Market research', 'Campaign support'],
        location: 'Chennai, Tamil Nadu',
        type: 'Internship',
        salaryMin: 15000,
        salaryMax: 25000,
        postedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
        deadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'active',
        remote: false,
        skills: ['Content Writing', 'Social Media', 'Analytics', 'Marketing']
    }
];

const sampleApplications = [
    {
        id: '1',
        jobId: '1',
        seekerId: '1',
        coverLetter: 'I am excited to apply for this position. With my 3 years of React experience, I believe I would be a great fit for your team.',
        resume: 'https://www.w3.org/WAI/WCAG21/Techniques/pdf/img/table-word.pdf',
        status: 'shortlisted',
        appliedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date().toISOString()
    }
];

export function JobProvider({ children }) {
    const [jobs, setJobs] = useState([]);
    const [applications, setApplications] = useState([]);
    const [savedJobs, setSavedJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    // External jobs state
    const [externalJobs, setExternalJobs] = useState([]);
    const [externalLoading, setExternalLoading] = useState(false);
    const [externalError, setExternalError] = useState(null);
    const [lastExternalSearch, setLastExternalSearch] = useState(null);

    useEffect(() => {
        // Load jobs from localStorage
        const storedJobs = localStorage.getItem('jobportal_jobs');
        if (storedJobs) {
            setJobs(JSON.parse(storedJobs));
        } else {
            setJobs(sampleJobs);
            localStorage.setItem('jobportal_jobs', JSON.stringify(sampleJobs));
        }

        // Load applications
        const storedApplications = localStorage.getItem('jobportal_applications');
        if (storedApplications) {
            setApplications(JSON.parse(storedApplications));
        } else {
            setApplications(sampleApplications);
            localStorage.setItem('jobportal_applications', JSON.stringify(sampleApplications));
        }

        // Load saved jobs
        const storedSavedJobs = localStorage.getItem('jobportal_saved_jobs');
        if (storedSavedJobs) {
            setSavedJobs(JSON.parse(storedSavedJobs));
        }

        setLoading(false);
    }, []);

    // Job CRUD operations
    const createJob = (jobData) => {
        const newJob = {
            id: Date.now().toString(),
            employerId: user.id,
            company: user.company,
            companyLogo: user.companyLogo,
            postedAt: new Date().toISOString(),
            status: 'active',
            ...jobData
        };

        const updatedJobs = [newJob, ...jobs];
        setJobs(updatedJobs);
        localStorage.setItem('jobportal_jobs', JSON.stringify(updatedJobs));
        return { success: true, job: newJob };
    };

    const updateJob = (jobId, updates) => {
        const updatedJobs = jobs.map(job =>
            job.id === jobId ? { ...job, ...updates } : job
        );
        setJobs(updatedJobs);
        localStorage.setItem('jobportal_jobs', JSON.stringify(updatedJobs));
        return { success: true };
    };

    const deleteJob = (jobId) => {
        const updatedJobs = jobs.filter(job => job.id !== jobId);
        setJobs(updatedJobs);
        localStorage.setItem('jobportal_jobs', JSON.stringify(updatedJobs));

        // Also remove related applications
        const updatedApplications = applications.filter(app => app.jobId !== jobId);
        setApplications(updatedApplications);
        localStorage.setItem('jobportal_applications', JSON.stringify(updatedApplications));

        return { success: true };
    };

    const getJob = (jobId) => {
        return jobs.find(job => job.id === jobId);
    };

    const getEmployerJobs = (employerId) => {
        return jobs.filter(job => job.employerId === employerId);
    };

    // Application operations
    const applyToJob = (jobId, applicationData) => {
        // Check if already applied
        const existingApplication = applications.find(
            app => app.jobId === jobId && app.seekerId === user.id
        );

        if (existingApplication) {
            return { success: false, error: 'You have already applied to this job' };
        }

        const newApplication = {
            id: Date.now().toString(),
            jobId,
            seekerId: user.id,
            status: 'pending',
            appliedAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            ...applicationData
        };

        const updatedApplications = [newApplication, ...applications];
        setApplications(updatedApplications);
        localStorage.setItem('jobportal_applications', JSON.stringify(updatedApplications));
        return { success: true, application: newApplication };
    };

    const updateApplicationStatus = (applicationId, status) => {
        const updatedApplications = applications.map(app =>
            app.id === applicationId
                ? { ...app, status, updatedAt: new Date().toISOString() }
                : app
        );
        setApplications(updatedApplications);
        localStorage.setItem('jobportal_applications', JSON.stringify(updatedApplications));
        return { success: true };
    };

    const getUserApplications = (seekerId) => {
        return applications.filter(app => app.seekerId === seekerId);
    };

    const getJobApplications = (jobId) => {
        return applications.filter(app => app.jobId === jobId);
    };

    const hasApplied = (jobId) => {
        if (!user) return false;
        return applications.some(app => app.jobId === jobId && app.seekerId === user.id);
    };

    // Saved jobs operations
    const saveJob = (jobId) => {
        if (!user) return { success: false, error: 'Please login to save jobs' };

        const savedJobEntry = { jobId, seekerId: user.id };
        const isAlreadySaved = savedJobs.some(
            s => s.jobId === jobId && s.seekerId === user.id
        );

        if (isAlreadySaved) {
            // Unsave
            const updated = savedJobs.filter(
                s => !(s.jobId === jobId && s.seekerId === user.id)
            );
            setSavedJobs(updated);
            localStorage.setItem('jobportal_saved_jobs', JSON.stringify(updated));
            return { success: true, saved: false };
        } else {
            // Save
            const updated = [...savedJobs, savedJobEntry];
            setSavedJobs(updated);
            localStorage.setItem('jobportal_saved_jobs', JSON.stringify(updated));
            return { success: true, saved: true };
        }
    };

    const isJobSaved = (jobId) => {
        if (!user) return false;
        return savedJobs.some(s => s.jobId === jobId && s.seekerId === user.id);
    };

    const getUserSavedJobs = (seekerId) => {
        const userSaved = savedJobs.filter(s => s.seekerId === seekerId);
        return userSaved.map(s => jobs.find(j => j.id === s.jobId)).filter(Boolean);
    };

    // Search and filter
    const searchJobs = (filters) => {
        let filtered = jobs.filter(job => job.status === 'active');

        if (filters.keyword) {
            const keyword = filters.keyword.toLowerCase();
            filtered = filtered.filter(job =>
                job.title.toLowerCase().includes(keyword) ||
                job.company.toLowerCase().includes(keyword) ||
                job.description.toLowerCase().includes(keyword) ||
                job.skills?.some(s => s.toLowerCase().includes(keyword))
            );
        }

        if (filters.location) {
            filtered = filtered.filter(job =>
                job.location.toLowerCase().includes(filters.location.toLowerCase())
            );
        }

        if (filters.type && filters.type !== 'all') {
            filtered = filtered.filter(job => job.type === filters.type);
        }

        if (filters.remote) {
            filtered = filtered.filter(job => job.remote);
        }

        if (filters.salaryMin) {
            filtered = filtered.filter(job => job.salaryMax >= parseInt(filters.salaryMin));
        }

        if (filters.salaryMax) {
            filtered = filtered.filter(job => job.salaryMin <= parseInt(filters.salaryMax));
        }

        return filtered;
    };

    // Fetch external jobs from JSearch API
    const fetchExternalJobs = useCallback(async (params = {}) => {
        setExternalLoading(true);
        setExternalError(null);

        try {
            const result = await searchExternalJobs({
                query: params.keyword || 'developer',
                location: params.location || 'India',
                remoteOnly: params.remote || false,
                employmentType: params.type ? mapTypeToApi(params.type) : null,
                datePosted: 'month',
                page: params.page || 1
            });

            if (result.error) {
                setExternalError(result.error);
                setExternalJobs([]);
            } else {
                setExternalJobs(result.jobs);
                setLastExternalSearch(params);
            }

            return result;
        } catch (error) {
            setExternalError('Failed to fetch external jobs');
            return { jobs: [], error: error.message };
        } finally {
            setExternalLoading(false);
        }
    }, []);

    // Map our job types to API format
    const mapTypeToApi = (type) => {
        const typeMap = {
            'Full-time': 'FULLTIME',
            'Part-time': 'PARTTIME',
            'Contract': 'CONTRACTOR',
            'Internship': 'INTERN'
        };
        return typeMap[type] || null;
    };

    // Get external job by ID
    const getExternalJob = useCallback(async (jobId) => {
        // First check if it's in our cached external jobs
        const cachedJob = externalJobs.find(j => j.id === jobId);
        if (cachedJob) return cachedJob;

        // Otherwise fetch from API
        const result = await getExternalJobDetails(jobId);
        return result.job;
    }, [externalJobs]);

    // Combined search for both local and external jobs
    const searchAllJobs = useCallback(async (filters, includeExternal = false) => {
        const localResults = searchJobs(filters);

        if (!includeExternal) {
            return { local: localResults, external: [], error: null };
        }

        const externalResult = await fetchExternalJobs(filters);
        return {
            local: localResults,
            external: externalResult.jobs,
            error: externalResult.error
        };
    }, [searchJobs, fetchExternalJobs]);

    const value = {
        // Local jobs
        jobs,
        applications,
        savedJobs,
        loading,
        createJob,
        updateJob,
        deleteJob,
        getJob,
        getEmployerJobs,
        applyToJob,
        updateApplicationStatus,
        getUserApplications,
        getJobApplications,
        hasApplied,
        saveJob,
        isJobSaved,
        getUserSavedJobs,
        searchJobs,
        // External jobs (API)
        externalJobs,
        externalLoading,
        externalError,
        lastExternalSearch,
        fetchExternalJobs,
        getExternalJob,
        searchAllJobs
    };

    return (
        <JobContext.Provider value={value}>
            {children}
        </JobContext.Provider>
    );
}

export function useJobs() {
    const context = useContext(JobContext);
    if (!context) {
        throw new Error('useJobs must be used within a JobProvider');
    }
    return context;
}

export default JobContext;
