import { Link } from 'react-router-dom';
import { Briefcase, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer-custom">
            <div className="container">
                <div className="row g-4">
                    {/* Brand */}
                    <div className="col-lg-4 col-md-6">
                        <Link to="/" className="d-flex align-items-center gap-2 text-decoration-none mb-3">
                            <div className="gradient-primary p-2 rounded-3">
                                <Briefcase className="text-white" size={24} />
                            </div>
                            <span className="fw-bold fs-4 text-gradient">TalentTrack</span>
                        </Link>
                        <p style={{ color: 'var(--text-secondary)' }} className="mb-4">
                            Your gateway to dream careers. Connect with top employers and find opportunities
                            that match your skills and aspirations.
                        </p>
                        <div className="d-flex gap-3">
                            <a href="#" className="p-2 rounded-circle" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }}>
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="p-2 rounded-circle" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }}>
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="p-2 rounded-circle" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }}>
                                <Linkedin size={18} />
                            </a>
                            <a href="#" className="p-2 rounded-circle" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }}>
                                <Instagram size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="col-lg-2 col-md-6">
                        <h6 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>For Job Seekers</h6>
                        <ul className="list-unstyled">
                            <li className="mb-2">
                                <Link to="/jobs" style={{ color: 'var(--text-secondary)' }} className="text-decoration-none">Browse Jobs</Link>
                            </li>
                            <li className="mb-2">
                                <Link to="/register" style={{ color: 'var(--text-secondary)' }} className="text-decoration-none">Create Account</Link>
                            </li>
                            <li className="mb-2">
                                <Link to="/dashboard/seeker" style={{ color: 'var(--text-secondary)' }} className="text-decoration-none">Dashboard</Link>
                            </li>
                            <li className="mb-2">
                                <a href="#" style={{ color: 'var(--text-secondary)' }} className="text-decoration-none">Career Advice</a>
                            </li>
                        </ul>
                    </div>

                    {/* Employers */}
                    <div className="col-lg-2 col-md-6">
                        <h6 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>For Employers</h6>
                        <ul className="list-unstyled">
                            <li className="mb-2">
                                <Link to="/post-job" style={{ color: 'var(--text-secondary)' }} className="text-decoration-none">Post a Job</Link>
                            </li>
                            <li className="mb-2">
                                <Link to="/register" style={{ color: 'var(--text-secondary)' }} className="text-decoration-none">Create Account</Link>
                            </li>
                            <li className="mb-2">
                                <Link to="/dashboard/employer" style={{ color: 'var(--text-secondary)' }} className="text-decoration-none">Dashboard</Link>
                            </li>
                            <li className="mb-2">
                                <a href="#" style={{ color: 'var(--text-secondary)' }} className="text-decoration-none">Pricing Plans</a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="col-lg-4 col-md-6">
                        <h6 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>Contact Us</h6>
                        <ul className="list-unstyled">
                            <li className="mb-3 d-flex align-items-center gap-2">
                                <MapPin size={18} style={{ color: 'var(--primary)' }} />
                                <span style={{ color: 'var(--text-secondary)' }}>123 Job Street, Career City, CC 12345</span>
                            </li>
                            <li className="mb-3 d-flex align-items-center gap-2">
                                <Mail size={18} style={{ color: 'var(--primary)' }} />
                                <a href="mailto:support@jobconnect.com" style={{ color: 'var(--text-secondary)' }} className="text-decoration-none">
                                    support@TalentTrack.com
                                </a>
                            </li>
                            <li className="mb-3 d-flex align-items-center gap-2">
                                <Phone size={18} style={{ color: 'var(--primary)' }} />
                                <a href="tel:+1234567890" style={{ color: 'var(--text-secondary)' }} className="text-decoration-none">
                                    +1 (234) 567-890
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <hr className="my-4" style={{ borderColor: 'var(--border-color)' }} />

                <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
                    <p className="mb-0 small" style={{ color: 'var(--text-muted)' }}>
                        © {currentYear} TalentTrack. All rights reserved.
                    </p>
                    <div className="d-flex gap-4">
                        <a href="#" className="small text-decoration-none" style={{ color: 'var(--text-muted)' }}>Privacy Policy</a>
                        <a href="#" className="small text-decoration-none" style={{ color: 'var(--text-muted)' }}>Terms of Service</a>
                        <a href="#" className="small text-decoration-none" style={{ color: 'var(--text-muted)' }}>Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
