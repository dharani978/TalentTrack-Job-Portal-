import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Briefcase } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useAuth();
    const toast = useToast();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const from = location.state?.from?.pathname || '/';

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }
        if (!formData.password) {
            newErrors.password = 'Password is required';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        setLoading(true);

        const result = login(formData.email, formData.password);

        if (result.success) {
            toast.success('Welcome back!');
            // Redirect based on role
            if (result.user.role === 'employer') {
                navigate('/dashboard/employer');
            } else {
                navigate(from === '/' ? '/dashboard/seeker' : from);
            }
        } else {
            toast.error(result.error);
            setErrors({ general: result.error });
        }

        setLoading(false);
    };

    return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center py-5" style={{ background: 'var(--bg-secondary)' }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-6 col-lg-5 col-xl-4">
                        <div className="card-custom fade-in">
                            {/* Header */}
                            <div className="text-center mb-4">
                                <Link to="/" className="d-inline-flex align-items-center gap-2 text-decoration-none mb-4">
                                    <div className="gradient-primary p-2 rounded-3">
                                        <Briefcase className="text-white" size={24} />
                                    </div>
                                    <span className="fw-bold fs-4 text-gradient">JobConnect</span>
                                </Link>
                                <h2 className="fw-bold mb-2" style={{ color: 'var(--text-primary)' }}>Welcome Back!</h2>
                                <p style={{ color: 'var(--text-secondary)' }}>Sign in to continue to your account</p>
                            </div>

                            {/* Demo Credentials */}
                            <div className="p-3 rounded-3 mb-4" style={{ background: 'rgba(99, 102, 241, 0.1)' }}>
                                <p className="mb-2 small fw-medium" style={{ color: 'var(--primary)' }}>Demo Credentials:</p>
                                <p className="mb-1 small" style={{ color: 'var(--text-secondary)' }}>
                                    <strong>Job Seeker:</strong> seeker@demo.com / demo123
                                </p>
                                <p className="mb-0 small" style={{ color: 'var(--text-secondary)' }}>
                                    <strong>Employer:</strong> employer@demo.com / demo123
                                </p>
                            </div>

                            {/* Error Alert */}
                            {errors.general && (
                                <div className="alert alert-danger py-2" role="alert">
                                    {errors.general}
                                </div>
                            )}

                            {/* Form */}
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label fw-medium" style={{ color: 'var(--text-primary)' }}>
                                        Email Address
                                    </label>
                                    <div className="position-relative">
                                        <Mail
                                            className="position-absolute top-50 translate-middle-y ms-3"
                                            size={18}
                                            style={{ color: 'var(--text-muted)' }}
                                        />
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="Enter your email"
                                            className={`input-custom ps-5 ${errors.email ? 'border-danger' : ''}`}
                                        />
                                    </div>
                                    {errors.email && <small className="text-danger">{errors.email}</small>}
                                </div>

                                <div className="mb-4">
                                    <label className="form-label fw-medium" style={{ color: 'var(--text-primary)' }}>
                                        Password
                                    </label>
                                    <div className="position-relative">
                                        <Lock
                                            className="position-absolute top-50 translate-middle-y ms-3"
                                            size={18}
                                            style={{ color: 'var(--text-muted)' }}
                                        />
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            placeholder="Enter your password"
                                            className={`input-custom ps-5 pe-5 ${errors.password ? 'border-danger' : ''}`}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="position-absolute top-50 translate-middle-y end-0 me-3 border-0 bg-transparent"
                                            style={{ cursor: 'pointer', color: 'var(--text-muted)' }}
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                    {errors.password && <small className="text-danger">{errors.password}</small>}
                                </div>

                                <div className="d-flex justify-content-between align-items-center mb-4">
                                    <div className="form-check">
                                        <input type="checkbox" id="remember" className="form-check-input" />
                                        <label htmlFor="remember" className="form-check-label small" style={{ color: 'var(--text-secondary)' }}>
                                            Remember me
                                        </label>
                                    </div>
                                    <a href="#" className="small" style={{ color: 'var(--primary)' }}>
                                        Forgot password?
                                    </a>
                                </div>

                                <button
                                    type="submit"
                                    className="btn-primary-custom w-100 py-3 mb-4"
                                    disabled={loading}
                                >
                                    {loading ? 'Signing in...' : 'Sign In'}
                                </button>

                                <p className="text-center mb-0" style={{ color: 'var(--text-secondary)' }}>
                                    Don't have an account?{' '}
                                    <Link to="/register" style={{ color: 'var(--primary)' }}>
                                        Sign up
                                    </Link>
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;
