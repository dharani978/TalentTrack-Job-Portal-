import { useState } from 'react';
import { Calendar, MapPin, DollarSign, Briefcase } from 'lucide-react';

function JobForm({ initialData = {}, onSubmit, onCancel, isEditing = false }) {
    const [formData, setFormData] = useState({
        title: initialData.title || '',
        description: initialData.description || '',
        qualifications: initialData.qualifications || [''],
        responsibilities: initialData.responsibilities || [''],
        location: initialData.location || '',
        type: initialData.type || 'Full-time',
        salaryMin: initialData.salaryMin || '',
        salaryMax: initialData.salaryMax || '',
        remote: initialData.remote || false,
        skills: initialData.skills?.join(', ') || '',
        deadline: initialData.deadline ? new Date(initialData.deadline).toISOString().split('T')[0] : ''
    });

    const [errors, setErrors] = useState({});

    const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship'];

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
        // Clear error on change
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleArrayChange = (field, index, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: prev[field].map((item, i) => i === index ? value : item)
        }));
    };

    const addArrayItem = (field) => {
        setFormData(prev => ({
            ...prev,
            [field]: [...prev[field], '']
        }));
    };

    const removeArrayItem = (field, index) => {
        if (formData[field].length > 1) {
            setFormData(prev => ({
                ...prev,
                [field]: prev[field].filter((_, i) => i !== index)
            }));
        }
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.title.trim()) newErrors.title = 'Job title is required';
        if (!formData.description.trim()) newErrors.description = 'Description is required';
        if (!formData.location.trim()) newErrors.location = 'Location is required';
        if (!formData.salaryMin) newErrors.salaryMin = 'Minimum salary is required';
        if (!formData.salaryMax) newErrors.salaryMax = 'Maximum salary is required';
        if (Number(formData.salaryMin) > Number(formData.salaryMax)) {
            newErrors.salaryMax = 'Max salary must be greater than min';
        }
        if (!formData.deadline) newErrors.deadline = 'Application deadline is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;

        const jobData = {
            ...formData,
            salaryMin: Number(formData.salaryMin),
            salaryMax: Number(formData.salaryMax),
            qualifications: formData.qualifications.filter(q => q.trim()),
            responsibilities: formData.responsibilities.filter(r => r.trim()),
            skills: formData.skills.split(',').map(s => s.trim()).filter(Boolean),
            deadline: new Date(formData.deadline).toISOString()
        };

        onSubmit(jobData);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="row g-4">
                {/* Job Title */}
                <div className="col-12">
                    <label className="form-label fw-medium" style={{ color: 'var(--text-primary)' }}>
                        Job Title *
                    </label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="e.g., Senior React Developer"
                        className={`input-custom ${errors.title ? 'border-danger' : ''}`}
                    />
                    {errors.title && <small className="text-danger">{errors.title}</small>}
                </div>

                {/* Description */}
                <div className="col-12">
                    <label className="form-label fw-medium" style={{ color: 'var(--text-primary)' }}>
                        Job Description *
                    </label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Describe the role, team, and what makes this opportunity exciting..."
                        className={`input-custom ${errors.description ? 'border-danger' : ''}`}
                        rows={5}
                    />
                    {errors.description && <small className="text-danger">{errors.description}</small>}
                </div>

                {/* Location & Type */}
                <div className="col-md-6">
                    <label className="form-label fw-medium d-flex align-items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <MapPin size={16} />
                        Location *
                    </label>
                    <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="e.g., San Francisco, CA"
                        className={`input-custom ${errors.location ? 'border-danger' : ''}`}
                    />
                    {errors.location && <small className="text-danger">{errors.location}</small>}
                </div>

                <div className="col-md-6">
                    <label className="form-label fw-medium d-flex align-items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <Briefcase size={16} />
                        Job Type *
                    </label>
                    <select
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        className="input-custom"
                    >
                        {jobTypes.map(type => (
                            <option key={type} value={type}>{type}</option>
                        ))}
                    </select>
                </div>

                {/* Salary Range */}
                <div className="col-md-6">
                    <label className="form-label fw-medium d-flex align-items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <DollarSign size={16} />
                        Salary Range *
                    </label>
                    <div className="d-flex gap-2 align-items-center">
                        <input
                            type="number"
                            name="salaryMin"
                            value={formData.salaryMin}
                            onChange={handleChange}
                            placeholder="Min"
                            className={`input-custom ${errors.salaryMin ? 'border-danger' : ''}`}
                        />
                        <span style={{ color: 'var(--text-muted)' }}>to</span>
                        <input
                            type="number"
                            name="salaryMax"
                            value={formData.salaryMax}
                            onChange={handleChange}
                            placeholder="Max"
                            className={`input-custom ${errors.salaryMax ? 'border-danger' : ''}`}
                        />
                    </div>
                    {(errors.salaryMin || errors.salaryMax) && (
                        <small className="text-danger">{errors.salaryMin || errors.salaryMax}</small>
                    )}
                </div>

                {/* Deadline */}
                <div className="col-md-6">
                    <label className="form-label fw-medium d-flex align-items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <Calendar size={16} />
                        Application Deadline *
                    </label>
                    <input
                        type="date"
                        name="deadline"
                        value={formData.deadline}
                        onChange={handleChange}
                        className={`input-custom ${errors.deadline ? 'border-danger' : ''}`}
                        min={new Date().toISOString().split('T')[0]}
                    />
                    {errors.deadline && <small className="text-danger">{errors.deadline}</small>}
                </div>

                {/* Remote Toggle */}
                <div className="col-12">
                    <div className="form-check">
                        <input
                            type="checkbox"
                            id="remote"
                            name="remote"
                            checked={formData.remote}
                            onChange={handleChange}
                            className="form-check-input"
                        />
                        <label htmlFor="remote" className="form-check-label fw-medium" style={{ color: 'var(--text-primary)' }}>
                            This is a remote position
                        </label>
                    </div>
                </div>

                {/* Qualifications */}
                <div className="col-12">
                    <label className="form-label fw-medium" style={{ color: 'var(--text-primary)' }}>
                        Qualifications
                    </label>
                    {formData.qualifications.map((qual, index) => (
                        <div key={index} className="d-flex gap-2 mb-2">
                            <input
                                type="text"
                                value={qual}
                                onChange={(e) => handleArrayChange('qualifications', index, e.target.value)}
                                placeholder="e.g., 5+ years of experience"
                                className="input-custom"
                            />
                            <button
                                type="button"
                                onClick={() => removeArrayItem('qualifications', index)}
                                className="btn-secondary-custom px-3"
                                disabled={formData.qualifications.length === 1}
                            >
                                ×
                            </button>
                        </div>
                    ))}
                    <button
                        type="button"
                        onClick={() => addArrayItem('qualifications')}
                        className="btn btn-sm"
                        style={{ color: 'var(--primary)', background: 'transparent' }}
                    >
                        + Add Qualification
                    </button>
                </div>

                {/* Responsibilities */}
                <div className="col-12">
                    <label className="form-label fw-medium" style={{ color: 'var(--text-primary)' }}>
                        Responsibilities
                    </label>
                    {formData.responsibilities.map((resp, index) => (
                        <div key={index} className="d-flex gap-2 mb-2">
                            <input
                                type="text"
                                value={resp}
                                onChange={(e) => handleArrayChange('responsibilities', index, e.target.value)}
                                placeholder="e.g., Build and maintain web applications"
                                className="input-custom"
                            />
                            <button
                                type="button"
                                onClick={() => removeArrayItem('responsibilities', index)}
                                className="btn-secondary-custom px-3"
                                disabled={formData.responsibilities.length === 1}
                            >
                                ×
                            </button>
                        </div>
                    ))}
                    <button
                        type="button"
                        onClick={() => addArrayItem('responsibilities')}
                        className="btn btn-sm"
                        style={{ color: 'var(--primary)', background: 'transparent' }}
                    >
                        + Add Responsibility
                    </button>
                </div>

                {/* Skills */}
                <div className="col-12">
                    <label className="form-label fw-medium" style={{ color: 'var(--text-primary)' }}>
                        Required Skills
                    </label>
                    <input
                        type="text"
                        name="skills"
                        value={formData.skills}
                        onChange={handleChange}
                        placeholder="e.g., React, TypeScript, Node.js (comma separated)"
                        className="input-custom"
                    />
                    <small style={{ color: 'var(--text-muted)' }}>Separate skills with commas</small>
                </div>

                {/* Actions */}
                <div className="col-12 d-flex gap-3 justify-content-end pt-3 border-top" style={{ borderColor: 'var(--border-color)' }}>
                    <button type="button" onClick={onCancel} className="btn-secondary-custom">
                        Cancel
                    </button>
                    <button type="submit" className="btn-primary-custom">
                        {isEditing ? 'Update Job' : 'Post Job'}
                    </button>
                </div>
            </div>
        </form>
    );
}

export default JobForm;
