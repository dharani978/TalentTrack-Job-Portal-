import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import {
    Briefcase,
    Sun,
    Moon,
    Menu,
    X,
    User,
    LogOut,
    LayoutDashboard,
    PlusCircle,
    FileText
} from 'lucide-react';
import { useState } from 'react';

function Navbar() {
    const { user, logout, isAuthenticated, isEmployer, isSeeker } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
        setProfileDropdownOpen(false);
    };

    const getDashboardLink = () => {
        if (isEmployer) return '/dashboard/employer';
        if (isSeeker) return '/dashboard/seeker';
        return '/';
    };

    return (
        <nav className="navbar-custom py-3">
            <div className="container">
                <div className="d-flex align-items-center justify-content-between">
                    {/* Logo */}
                    <Link to="/" className="d-flex align-items-center gap-2 text-decoration-none">
                        <div className="gradient-primary p-2 rounded-3">
                            <Briefcase className="text-white" size={24} />
                        </div>
                        <span className="fw-bold fs-4 text-gradient">TalentTrack</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="d-none d-lg-flex align-items-center gap-4">
                        <Link to="/jobs" className="nav-link fw-medium" style={{ color: 'var(--text-secondary)' }}>
                            Find Jobs
                        </Link>
                        {isEmployer && (
                            <Link to="/post-job" className="nav-link fw-medium" style={{ color: 'var(--text-secondary)' }}>
                                Post a Job
                            </Link>
                        )}
                        {isAuthenticated && (
                            <Link to={getDashboardLink()} className="nav-link fw-medium" style={{ color: 'var(--text-secondary)' }}>
                                Dashboard
                            </Link>
                        )}
                    </div>

                    {/* Right Side Actions */}
                    <div className="d-flex align-items-center gap-3">
                        {/* Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            className="theme-toggle"
                            aria-label="Toggle theme"
                        >
                            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                        </button>

                        {/* Auth Buttons */}
                        {!isAuthenticated ? (
                            <div className="d-none d-lg-flex gap-2">
                                <Link to="/login" className="btn-secondary-custom">
                                    Sign In
                                </Link>
                                <Link to="/register" className="btn-primary-custom">
                                    Get Started
                                </Link>
                            </div>
                        ) : (
                            <div className="position-relative d-none d-lg-block">
                                <button
                                    onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                                    className="d-flex align-items-center gap-2 p-2 rounded-3 border-0"
                                    style={{
                                        background: 'var(--bg-secondary)',
                                        cursor: 'pointer',
                                        border: '1px solid var(--border-color)'
                                    }}
                                >
                                    <div className="avatar-sm">
                                        {user?.name?.charAt(0).toUpperCase() || 'U'}
                                    </div>
                                    <span className="fw-medium d-none d-xl-inline" style={{ color: 'var(--text-primary)' }}>
                                        {user?.name?.split(' ')[0]}
                                    </span>
                                </button>

                                {profileDropdownOpen && (
                                    <div
                                        className="position-absolute end-0 mt-2 py-2 rounded-3 shadow-lg"
                                        style={{
                                            background: 'var(--bg-primary)',
                                            border: '1px solid var(--border-color)',
                                            minWidth: '200px',
                                            zIndex: 1000
                                        }}
                                    >
                                        <div className="px-3 py-2 border-bottom" style={{ borderColor: 'var(--border-color)' }}>
                                            <p className="mb-0 fw-semibold" style={{ color: 'var(--text-primary)' }}>{user?.name}</p>
                                            <p className="mb-0 small" style={{ color: 'var(--text-muted)' }}>{user?.email}</p>
                                        </div>
                                        <Link
                                            to="/profile"
                                            className="d-flex align-items-center gap-2 px-3 py-2 text-decoration-none"
                                            style={{ color: 'var(--text-secondary)' }}
                                            onClick={() => setProfileDropdownOpen(false)}
                                        >
                                            <User size={18} />
                                            My Profile
                                        </Link>
                                        <Link
                                            to={getDashboardLink()}
                                            className="d-flex align-items-center gap-2 px-3 py-2 text-decoration-none"
                                            style={{ color: 'var(--text-secondary)' }}
                                            onClick={() => setProfileDropdownOpen(false)}
                                        >
                                            <LayoutDashboard size={18} />
                                            Dashboard
                                        </Link>
                                        {isEmployer && (
                                            <Link
                                                to="/post-job"
                                                className="d-flex align-items-center gap-2 px-3 py-2 text-decoration-none"
                                                style={{ color: 'var(--text-secondary)' }}
                                                onClick={() => setProfileDropdownOpen(false)}
                                            >
                                                <PlusCircle size={18} />
                                                Post a Job
                                            </Link>
                                        )}
                                        {isSeeker && (
                                            <Link
                                                to="/applications"
                                                className="d-flex align-items-center gap-2 px-3 py-2 text-decoration-none"
                                                style={{ color: 'var(--text-secondary)' }}
                                                onClick={() => setProfileDropdownOpen(false)}
                                            >
                                                <FileText size={18} />
                                                My Applications
                                            </Link>
                                        )}
                                        <hr className="my-2" style={{ borderColor: 'var(--border-color)' }} />
                                        <button
                                            onClick={handleLogout}
                                            className="d-flex align-items-center gap-2 px-3 py-2 w-100 border-0 text-start"
                                            style={{
                                                background: 'transparent',
                                                color: 'var(--danger)',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            <LogOut size={18} />
                                            Sign Out
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Mobile Menu Button */}
                        <button
                            className="d-lg-none border-0 p-2 rounded-3"
                            style={{ background: 'var(--bg-secondary)', cursor: 'pointer' }}
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="d-lg-none mt-4 pt-4 border-top" style={{ borderColor: 'var(--border-color)' }}>
                        <div className="d-flex flex-column gap-3">
                            <Link
                                to="/jobs"
                                className="nav-link fw-medium py-2"
                                style={{ color: 'var(--text-secondary)' }}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Find Jobs
                            </Link>
                            {isEmployer && (
                                <Link
                                    to="/post-job"
                                    className="nav-link fw-medium py-2"
                                    style={{ color: 'var(--text-secondary)' }}
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Post a Job
                                </Link>
                            )}
                            {isAuthenticated && (
                                <>
                                    <Link
                                        to={getDashboardLink()}
                                        className="nav-link fw-medium py-2"
                                        style={{ color: 'var(--text-secondary)' }}
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        Dashboard
                                    </Link>
                                    <Link
                                        to="/profile"
                                        className="nav-link fw-medium py-2"
                                        style={{ color: 'var(--text-secondary)' }}
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        My Profile
                                    </Link>
                                    <button
                                        onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                                        className="btn-secondary-custom text-start"
                                        style={{ color: 'var(--danger)', borderColor: 'var(--danger)' }}
                                    >
                                        Sign Out
                                    </button>
                                </>
                            )}
                            {!isAuthenticated && (
                                <div className="d-flex flex-column gap-2 pt-3">
                                    <Link
                                        to="/login"
                                        className="btn-secondary-custom text-center"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        Sign In
                                    </Link>
                                    <Link
                                        to="/register"
                                        className="btn-primary-custom text-center"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        Get Started
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
