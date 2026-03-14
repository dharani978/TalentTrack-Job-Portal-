import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Phone, MapPin, FileText, Save, Camera, Briefcase, Building, Globe } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

function Profile() {
    const { user, updateProfile, isSeeker, isEmployer } = useAuth();
    const navigate = useNavigate();
    const toast = useToast();

    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        location: user?.location || '',
        bio: user?.bio || '',
        // Seeker fields
        skills: user?.skills?.join(', ') || '',
        experience: user?.experience || '',
        resume: user?.resume || null,
        // Employer fields
        company: user?.company || '',
        companyDescription: user?.companyDescription || '',
        website: user?.website || ''
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            // In a real app, this would upload to a server
            const reader = new FileReader();
            reader.onload = () => {
                setFormData(prev => ({ ...prev, resume: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const updates = {
            name: formData.name,
            phone: formData.phone,
            location: formData.location,
            bio: formData.bio,
            ...(isSeeker ? {
                skills: formData.skills.split(',').map(s => s.trim()).filter(Boolean),
                experience: formData.experience,
                resume: formData.resume
            } : {
                company: formData.company,
                companyDescription: formData.companyDescription,
                website: formData.website
            })
        };

        const result = updateProfile(updates);

        if (result.success) {
            toast.success('Profile updated successfully!');
        } else {
            toast.error('Failed to update profile');
        }

        setLoading(false);
    };

    const getInitials = () => {
        return user?.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U';
    };

    return (
        <div className="py-4 fade-in" style={{ minHeight: '100vh', background: 'var(--bg-secondary)' }}>
            <div className="container">
                <div className="row">
                    {/* Sidebar */}
                    <div className="col-lg-4 mb-4">
                        <div className="card-custom text-center">
                            {/* Avatar */}
                            <div className="position-relative d-inline-block mb-3">
                                <div className="avatar mx-auto" style={{ width: '120px', height: '120px', fontSize: '3rem' }}>
                                    {getInitials()}
                                </div>
                                <button
                                    className="position-absolute bottom-0 end-0 p-2 rounded-circle border-0"
                                    style={{
                                        background: 'var(--primary)',
                                        color: 'white',
                                        cursor: 'pointer'
                                    }}
                                >
                                    <Camera size={16} />
                                </button>
                            </div>

                            <h4 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>{user?.name}</h4>
                            <p className="mb-3" style={{ color: 'var(--text-secondary)' }}>
                                {isEmployer ? user?.company : `${user?.experience || 'Professional'}`}
                            </p>

                            <span className={`badge-custom ${isSeeker ? 'badge-primary' : 'badge-success'}`}>
                                {isSeeker ? (
                                    <><User size={12} /> Job Seeker</>
                                ) : (
                                    <><Building size={12} /> Employer</>
                                )}
                            </span>

                            <hr className="my-4" style={{ borderColor: 'var(--border-color)' }} />

                            <div className="text-start">
                                <div className="d-flex align-items-center gap-2 mb-3" style={{ color: 'var(--text-secondary)' }}>
                                    <Mail size={18} style={{ color: 'var(--primary)' }} />
                                    <span className="small">{user?.email}</span>
                                </div>
                                {user?.phone && (
                                    <div className="d-flex align-items-center gap-2 mb-3" style={{ color: 'var(--text-secondary)' }}>
                                        <Phone size={18} style={{ color: 'var(--primary)' }} />
                                        <span className="small">{user?.phone}</span>
                                    </div>
                                )}
                                {user?.location && (
                                    <div className="d-flex align-items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                                        <MapPin size={18} style={{ color: 'var(--primary)' }} />
                                        <span className="small">{user?.location}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="col-lg-8">
                        <div className="card-custom">
                            <h5 className="fw-bold mb-4" style={{ color: 'var(--text-primary)' }}>
                                Edit Profile
                            </h5>

                            <form onSubmit={handleSubmit}>
                                <div className="row g-4">
                                    {/* Basic Info */}
                                    <div className="col-12">
                                        <h6 className="fw-semibold mb-3" style={{ color: 'var(--text-secondary)' }}>
                                            Basic Information
                                        </h6>
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label fw-medium" style={{ color: 'var(--text-primary)' }}>
                                            Full Name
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
                                                className="input-custom ps-5"
                                            />
                                        </div>
                                    </div>

                                    <div className="col-md-6">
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
                                                disabled
                                                className="input-custom ps-5"
                                                style={{ opacity: 0.7 }}
                                            />
                                        </div>
                                        <small style={{ color: 'var(--text-muted)' }}>Email cannot be changed</small>
                                    </div>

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
                                                className="input-custom ps-5"
                                            />
                                        </div>
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label fw-medium" style={{ color: 'var(--text-primary)' }}>
                                            Location
                                        </label>
                                        <div className="position-relative">
                                            <MapPin
                                                className="position-absolute top-50 translate-middle-y ms-3"
                                                size={18}
                                                style={{ color: 'var(--text-muted)' }}
                                            />
                                            <input
                                                type="text"
                                                name="location"
                                                value={formData.location}
                                                onChange={handleChange}
                                                placeholder="City, State"
                                                className="input-custom ps-5"
                                            />
                                        </div>
                                    </div>

                                    <div className="col-12">
                                        <label className="form-label fw-medium" style={{ color: 'var(--text-primary)' }}>
                                            Bio
                                        </label>
                                        <textarea
                                            name="bio"
                                            value={formData.bio}
                                            onChange={handleChange}
                                            placeholder="Tell us about yourself..."
                                            className="input-custom"
                                            rows={3}
                                        />
                                    </div>

                                    {/* Seeker-specific fields */}
                                    {isSeeker && (
                                        <>
                                            <div className="col-12">
                                                <hr style={{ borderColor: 'var(--border-color)' }} />
                                                <h6 className="fw-semibold mb-3 mt-2" style={{ color: 'var(--text-secondary)' }}>
                                                    Professional Details
                                                </h6>
                                            </div>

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

                                            <div className="col-12">
                                                <label className="form-label fw-medium" style={{ color: 'var(--text-primary)' }}>
                                                    Resume
                                                </label>
                                                <div
                                                    className="p-4 rounded-3 text-center border-dashed"
                                                    style={{
                                                        border: '2px dashed var(--border-color)',
                                                        background: 'var(--bg-secondary)'
                                                    }}
                                                >
                                                    <FileText size={32} style={{ color: 'var(--text-muted)' }} className="mb-2" />
                                                    <p className="mb-2" style={{ color: 'var(--text-secondary)' }}>
                                                        {formData.resume ? 'Resume uploaded' : 'Upload your resume'}
                                                    </p>
                                                    <input
                                                        type="file"
                                                        id="resume"
                                                        accept=".pdf,.doc,.docx"
                                                        onChange={handleFileChange}
                                                        className="d-none"
                                                    />
                                                    <label htmlFor="resume" className="btn-secondary-custom" style={{ cursor: 'pointer' }}>
                                                        {formData.resume ? 'Change Resume' : 'Choose File'}
                                                    </label>
                                                </div>
                                            </div>
                                        </>
                                    )}

                                    {/* Employer-specific fields */}
                                    {isEmployer && (
                                        <>
                                            <div className="col-12">
                                                <hr style={{ borderColor: 'var(--border-color)' }} />
                                                <h6 className="fw-semibold mb-3 mt-2" style={{ color: 'var(--text-secondary)' }}>
                                                    Company Details
                                                </h6>
                                            </div>

                                            <div className="col-md-6">
                                                <label className="form-label fw-medium" style={{ color: 'var(--text-primary)' }}>
                                                    Company Name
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
                                                        className="input-custom ps-5"
                                                    />
                                                </div>
                                            </div>

                                            <div className="col-md-6">
                                                <label className="form-label fw-medium" style={{ color: 'var(--text-primary)' }}>
                                                    Website
                                                </label>
                                                <div className="position-relative">
                                                    <Globe
                                                        className="position-absolute top-50 translate-middle-y ms-3"
                                                        size={18}
                                                        style={{ color: 'var(--text-muted)' }}
                                                    />
                                                    <input
                                                        type="url"
                                                        name="website"
                                                        value={formData.website}
                                                        onChange={handleChange}
                                                        placeholder="https://yourcompany.com"
                                                        className="input-custom ps-5"
                                                    />
                                                </div>
                                            </div>

                                            <div className="col-12">
                                                <label className="form-label fw-medium" style={{ color: 'var(--text-primary)' }}>
                                                    Company Description
                                                </label>
                                                <textarea
                                                    name="companyDescription"
                                                    value={formData.companyDescription}
                                                    onChange={handleChange}
                                                    placeholder="Tell job seekers about your company..."
                                                    className="input-custom"
                                                    rows={4}
                                                />
                                            </div>
                                        </>
                                    )}

                                    {/* Submit */}
                                    <div className="col-12 d-flex justify-content-end gap-3 pt-3 border-top" style={{ borderColor: 'var(--border-color)' }}>
                                        <button
                                            type="button"
                                            onClick={() => navigate(-1)}
                                            className="btn-secondary-custom"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            className="btn-primary-custom"
                                            disabled={loading}
                                        >
                                            <Save size={18} />
                                            {loading ? 'Saving...' : 'Save Changes'}
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Profile;
