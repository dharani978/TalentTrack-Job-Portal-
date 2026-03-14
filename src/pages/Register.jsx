import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Briefcase, User, Building, Phone } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

function Register() {
    const navigate = useNavigate();
    const { register } = useAuth();
    const toast = useToast();

    const [role, setRole] = useState('seeker');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        // Seeker fields
        skills: '',
        experience: '',
        location: '',
        // Employer fields
        company: '',
        companyDescription: '',
        website: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }
        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        if (role === 'employer' && !formData.company.trim()) {
            newErrors.company = 'Company name is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        setLoading(true);

        const userData = {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            password: formData.password,
            role,
            ...(role === 'seeker' ? {
                skills: formData.skills.split(',').map(s => s.trim()).filter(Boolean),
                experience: formData.experience,
                location: formData.location
            } : {
                company: formData.company,
                companyDescription: formData.companyDescription,
                website: formData.website,
                location: formData.location
            })
        };

        const result = register(userData);

        if (result.success) {
            toast.success('Account created successfully!');
            navigate(role === 'employer' ? '/dashboard/employer' : '/dashboard/seeker');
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
                    <div className="col-md-8 col-lg-6">
                        <div className="card-custom fade-in">
                            {/* Header */}
                            <div className="text-center mb-4">
                                <Link to="/" className="d-inline-flex align-items-center gap-2 text-decoration-none mb-4">
                                    <div className="gradient-primary p-2 rounded-3">
                                        <Briefcase className="text-white" size={24} />
                                    </div>
                                    <span className="fw-bold fs-4 text-gradient">TalentTrack</span>
                                </Link>
                                <h2 className="fw-bold mb-2" style={{ color: 'var(--text-primary)' }}>Create Account</h2>
                                <p style={{ color: 'var(--text-secondary)' }}>Join our community today</p>
                            </div>

                            {/* Role Selection */}
                            <div className="d-flex gap-3 mb-4">
                                <button
                                    type="button"
                                    onClick={() => setRole('seeker')}
                                    className={`flex-grow-1 p-3 rounded-3 border d-flex flex-column align-items-center gap-2 ${role === 'seeker' ? 'border-primary' : ''
                                        }`}
                                    style={{
                                        background: role === 'seeker' ? 'rgba(99, 102, 241, 0.1)' : 'var(--bg-secondary)',
                                        borderColor: role === 'seeker' ? 'var(--primary)' : 'var(--border-color)',
                                        cursor: 'pointer'
                                    }}
                                >
                                    <User size={24} style={{ color: role === 'seeker' ? 'var(--primary)' : 'var(--text-muted)' }} />
                                    <span className="fw-medium" style={{ color: role === 'seeker' ? 'var(--primary)' : 'var(--text-secondary)' }}>
                                        Job Seeker
                                    </span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setRole('employer')}
                                    className={`flex-grow-1 p-3 rounded-3 border d-flex flex-column align-items-center gap-2`}
                                    style={{
                                        background: role === 'employer' ? 'rgba(99, 102, 241, 0.1)' : 'var(--bg-secondary)',
                                        borderColor: role === 'employer' ? 'var(--primary)' : 'var(--border-color)',
                                        cursor: 'pointer'
                                    }}
                                >
                                    <Building size={24} style={{ color: role === 'employer' ? 'var(--primary)' : 'var(--text-muted)' }} />
                                    <span className="fw-medium" style={{ color: role === 'employer' ? 'var(--primary)' : 'var(--text-secondary)' }}>
                                        Employer
                                    </span>
                                </button>
                            </div>

                            {/* Error Alert */}
                            {errors.general && (
                                <div className="alert alert-danger py-2" role="alert">
                                    {errors.general}
                                </div>
                            )}

                            {/* Form */}
                            <form onSubmit={handleSubmit}>
                                <div className="row g-3">
                                    {/* Full Name */}
                                    <div className="col-12">
                                        <label className="form-label fw-medium" style={{ color: 'var(--text-primary)' }}>
                                            Full Name *
                                        </label>
                                        <div className="position-relative">
                                            <User
                                                className="position-absolute top-50 translate-middle-y ms-3"
                                                size={18}
                                                style={{ color: 'var(--text-muted)' }}
                                            />
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                placeholder="Enter your full name"
                                                className={`input-custom ps-5 ${errors.name ? 'border-danger' : ''}`}
                                            />
                                        </div>
                                        {errors.name && <small className="text-danger">{errors.name}</small>}
                                    </div>

                                    {/* Email */}
                                    <div className="col-md-6">
                                        <label className="form-label fw-medium" style={{ color: 'var(--text-primary)' }}>
                                            Email Address *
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

                                    {/* Phone */}
                                    <div className="col-md-6">
                                        <label className="form-label fw-medium" style={{ color: 'var(--text-primary)' }}>
                                            Phone Number
                                        </label>
                                        <div className="position-relative">
                                            <Phone
                                                className="position-absolute top-50 translate-middle-y ms-3"
                                                size={18}
                                                style={{ color: 'var(--text-muted)' }}
                                            />
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                placeholder="Enter your phone"
                                                className="input-custom ps-5"
                                            />
                                        </div>
                                    </div>

                                    {/* Role-specific fields */}
                                    {role === 'employer' && (
                                        <>
                                            <div className="col-12">
                                                <label className="form-label fw-medium" style={{ color: 'var(--text-primary)' }}>
                                                    Company Name *
                                                </label>
                                                <div className="position-relative">
                                                    <Building
                                                        className="position-absolute top-50 translate-middle-y ms-3"
                                                        size={18}
                                                        style={{ color: 'var(--text-muted)' }}
                                                    />
                                                    <input
                                                        type="text"
                                                        name="company"
                                                        value={formData.company}
                                                        onChange={handleChange}
                                                        placeholder="Enter company name"
                                                        className={`input-custom ps-5 ${errors.company ? 'border-danger' : ''}`}
                                                    />
                                                </div>
                                                {errors.company && <small className="text-danger">{errors.company}</small>}
                                            </div>
                                            <div className="col-12">
                                                <label className="form-label fw-medium" style={{ color: 'var(--text-primary)' }}>
                                                    Company Website
                                                </label>
                                                <input
                                                    type="url"
                                                    name="website"
                                                    value={formData.website}
                                                    onChange={handleChange}
                                                    placeholder="https://yourcompany.com"
                                                    className="input-custom"
                                                />
                                            </div>
                                        </>
                                    )}

                                    {role === 'seeker' && (
                                        <>
                                            <div className="col-md-6">
                                                <label className="form-label fw-medium" style={{ color: 'var(--text-primary)' }}>
                                                    Skills
                                                </label>
                                                <input
                                                    type="text"
                                                    name="skills"
                                                    value={formData.skills}
                                                    onChange={handleChange}
                                                    placeholder="React, JavaScript, CSS"
                                                    className="input-custom"
                                                />
                                                <small style={{ color: 'var(--text-muted)' }}>Comma separated</small>
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label fw-medium" style={{ color: 'var(--text-primary)' }}>
                                                    Experience
                                                </label>
                                                <select
                                                    name="experience"
                                                    value={formData.experience}
                                                    onChange={handleChange}
                                                    className="input-custom"
                                                >
                                                    <option value="">Select experience</option>
                                                    <option value="Fresher">Fresher</option>
                                                    <option value="1-2 years">1-2 years</option>
                                                    <option value="3-5 years">3-5 years</option>
                                                    <option value="5-10 years">5-10 years</option>
                                                    <option value="10+ years">10+ years</option>
                                                </select>
                                            </div>
                                        </>
                                    )}

                                    {/* Location */}
                                    <div className="col-12">
                                        <label className="form-label fw-medium" style={{ color: 'var(--text-primary)' }}>
                                            Location
                                        </label>
                                        <input
                                            type="text"
                                            name="location"
                                            value={formData.location}
                                            onChange={handleChange}
                                            placeholder="City, State"
                                            className="input-custom"
                                        />
                                    </div>

                                    {/* Password */}
                                    <div className="col-md-6">
                                        <label className="form-label fw-medium" style={{ color: 'var(--text-primary)' }}>
                                            Password *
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
                                                placeholder="Create password"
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

                                    {/* Confirm Password */}
                                    <div className="col-md-6">
                                        <label className="form-label fw-medium" style={{ color: 'var(--text-primary)' }}>
                                            Confirm Password *
                                        </label>
                                        <div className="position-relative">
                                            <Lock
                                                className="position-absolute top-50 translate-middle-y ms-3"
                                                size={18}
                                                style={{ color: 'var(--text-muted)' }}
                                            />
                                            <input
                                                type={showPassword ? 'text' : 'password'}
                                                name="confirmPassword"
                                                value={formData.confirmPassword}
                                                onChange={handleChange}
                                                placeholder="Confirm password"
                                                className={`input-custom ps-5 ${errors.confirmPassword ? 'border-danger' : ''}`}
                                            />
                                        </div>
                                        {errors.confirmPassword && <small className="text-danger">{errors.confirmPassword}</small>}
                                    </div>
                                </div>

                                <div className="my-4">
                                    <div className="form-check">
                                        <input type="checkbox" id="terms" className="form-check-input" required />
                                        <label htmlFor="terms" className="form-check-label small" style={{ color: 'var(--text-secondary)' }}>
                                            I agree to the <a href="#" style={{ color: 'var(--primary)' }}>Terms of Service</a> and{' '}
                                            <a href="#" style={{ color: 'var(--primary)' }}>Privacy Policy</a>
                                        </label>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="btn-primary-custom w-100 py-3 mb-4"
                                    disabled={loading}
                                >
                                    {loading ? 'Creating account...' : 'Create Account'}
                                </button>

                                <p className="text-center mb-0" style={{ color: 'var(--text-secondary)' }}>
                                    Already have an account?{' '}
                                    <Link to="/login" style={{ color: 'var(--primary)' }}>
                                        Sign in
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

export default Register;
