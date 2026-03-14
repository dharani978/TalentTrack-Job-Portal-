import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, Users, Briefcase, Building, ArrowRight, CheckCircle, TrendingUp, Award } from 'lucide-react';
import { useState } from 'react';
import { useJobs } from '../context/JobContext';
import JobCard from '../components/jobs/JobCard';

function Home() {
    const navigate = useNavigate();
    const { jobs } = useJobs();
    const [searchKeyword, setSearchKeyword] = useState('');
    const [searchLocation, setSearchLocation] = useState('');

    const featuredJobs = jobs.filter(job => job.status === 'active').slice(0, 6);

    const handleSearch = (e) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (searchKeyword) params.set('keyword', searchKeyword);
        if (searchLocation) params.set('location', searchLocation);
        navigate(`/jobs?${params.toString()}`);
    };

    const stats = [
        { number: '10K+', label: 'Active Jobs', icon: Briefcase },
        { number: '5K+', label: 'Companies', icon: Building },
        { number: '50K+', label: 'Job Seekers', icon: Users },
        { number: '25K+', label: 'Placements', icon: Award }
    ];

    const features = [
        {
            icon: Search,
            title: 'Smart Job Search',
            description: 'Find your perfect job with our advanced search and filtering system.'
        },
        {
            icon: TrendingUp,
            title: 'Career Growth',
            description: 'Access opportunities that match your skills and career goals.'
        },
        {
            icon: CheckCircle,
            title: 'Easy Applications',
            description: 'Apply to multiple jobs with just a few clicks using your saved profile.'
        }
    ];

    return (
        <div className="fade-in">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-bg"></div>
                <div className="hero-pattern"></div>
                <div className="container position-relative">
                    <div className="row align-items-center">
                        <div className="col-lg-8 mx-auto text-center text-white">
                            <h1 className="display-4 fw-bold mb-4">
                                Where Talent Meets Opportunity
                            </h1>
                            <p className="lead mb-5 opacity-75">
                                Connect with top employers and discover opportunities that match your skills,
                                experience, and career aspirations.
                            </p>

                            {/* Search Box */}
                            <form onSubmit={handleSearch} className="search-box">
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
                                                value={searchKeyword}
                                                onChange={(e) => setSearchKeyword(e.target.value)}
                                                placeholder="Job title or keyword"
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
                                                value={searchLocation}
                                                onChange={(e) => setSearchLocation(e.target.value)}
                                                placeholder="Location"
                                                className="input-custom ps-5"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-3">
                                        <button type="submit" className="btn-primary-custom w-100 py-3">
                                            <Search size={18} />
                                            Search Jobs
                                        </button>
                                    </div>
                                </div>
                            </form>

                            <div className="mt-4 d-flex justify-content-center gap-4 flex-wrap">
                                <span className="small opacity-75">Popular:</span>
                                <Link to="/jobs?keyword=react" className="small text-white text-decoration-underline opacity-75">React Developer</Link>
                                <Link to="/jobs?keyword=designer" className="small text-white text-decoration-underline opacity-75">UI Designer</Link>
                                <Link to="/jobs?keyword=python" className="small text-white text-decoration-underline opacity-75">Python Developer</Link>
                                <Link to="/jobs?type=Remote" className="small text-white text-decoration-underline opacity-75">Remote Jobs</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-5" style={{ background: 'var(--bg-primary)', marginTop: '-60px', position: 'relative', zIndex: 10 }}>
                <div className="container">
                    <div className="row g-4">
                        {stats.map((stat, index) => (
                            <div key={index} className="col-6 col-md-3">
                                <div className="stat-card float-animation" style={{ animationDelay: `${index * 0.2}s` }}>
                                    <stat.icon size={32} style={{ color: 'var(--primary)' }} className="mb-3" />
                                    <div className="stat-number">{stat.number}</div>
                                    <p className="mb-0" style={{ color: 'var(--text-secondary)' }}>{stat.label}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Jobs Section */}
            <section className="py-5" style={{ background: 'var(--bg-secondary)' }}>
                <div className="container">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <div>
                            <h2 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>Featured Jobs</h2>
                            <p className="mb-0" style={{ color: 'var(--text-secondary)' }}>Discover your next opportunity</p>
                        </div>
                        <Link to="/jobs" className="btn-secondary-custom d-none d-md-flex">
                            View All Jobs
                            <ArrowRight size={18} />
                        </Link>
                    </div>

                    <div className="row g-4">
                        {featuredJobs.map(job => (
                            <div key={job.id} className="col-md-6 col-lg-4">
                                <JobCard job={job} />
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-4 d-md-none">
                        <Link to="/jobs" className="btn-primary-custom">
                            View All Jobs
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-5" style={{ background: 'var(--bg-primary)' }}>
                <div className="container">
                    <div className="text-center mb-5">
                        <h2 className="fw-bold mb-2" style={{ color: 'var(--text-primary)' }}>Why Choose TalentTrack?</h2>
                        <p style={{ color: 'var(--text-secondary)' }}>Everything you need to advance your career</p>
                    </div>

                    <div className="row g-4">
                        {features.map((feature, index) => (
                            <div key={index} className="col-md-4">
                                <div className="card-custom text-center h-100">
                                    <div
                                        className="d-inline-flex align-items-center justify-content-center rounded-circle mb-4"
                                        style={{
                                            width: '80px',
                                            height: '80px',
                                            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)'
                                        }}
                                    >
                                        <feature.icon size={32} style={{ color: 'var(--primary)' }} />
                                    </div>
                                    <h5 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>{feature.title}</h5>
                                    <p className="mb-0" style={{ color: 'var(--text-secondary)' }}>{feature.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-5 gradient-hero">
                <div className="container text-center text-white py-4">
                    <h2 className="fw-bold mb-3">Ready to Take the Next Step?</h2>
                    <p className="mb-4 opacity-75">Join thousands of professionals who found their dream jobs through TalentTrack</p>
                    <div className="d-flex justify-content-center gap-3 flex-wrap">
                        <Link to="/register" className="btn-primary-custom" style={{ background: 'white', color: 'var(--primary)' }}>
                            Create Account
                        </Link>
                        <Link to="/jobs" className="btn-secondary-custom" style={{ borderColor: 'white', color: 'white' }}>
                            Browse Jobs
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;
