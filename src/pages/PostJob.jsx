import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useJobs } from '../context/JobContext';
import { useToast } from '../context/ToastContext';
import JobForm from '../components/jobs/JobForm';

function PostJob() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { user } = useAuth();
    const { createJob, updateJob, getJob } = useJobs();
    const toast = useToast();

    const editJobId = searchParams.get('edit');
    const [existingJob, setExistingJob] = useState(null);

    useEffect(() => {
        if (editJobId) {
            const job = getJob(editJobId);
            if (job && job.employerId === user?.id) {
                setExistingJob(job);
            } else {
                navigate('/post-job');
            }
        }
    }, [editJobId, getJob, user, navigate]);

    const handleSubmit = (jobData) => {
        if (editJobId && existingJob) {
            // Update existing job
            const result = updateJob(editJobId, jobData);
            if (result.success) {
                toast.success('Job updated successfully!');
                navigate('/dashboard/employer');
            }
        } else {
            // Create new job
            const result = createJob(jobData);
            if (result.success) {
                toast.success('Job posted successfully!');
                navigate('/dashboard/employer');
            }
        }
    };

    const handleCancel = () => {
        navigate(-1);
    };

    return (
        <div className="py-4 fade-in" style={{ minHeight: '100vh', background: 'var(--bg-secondary)' }}>
            <div className="container">
                {/* Back Button */}
                <button
                    onClick={() => navigate(-1)}
                    className="d-flex align-items-center gap-2 mb-4 border-0 bg-transparent"
                    style={{ color: 'var(--text-secondary)', cursor: 'pointer' }}
                >
                    <ArrowLeft size={20} />
                    Back
                </button>

                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div className="card-custom">
                            <div className="mb-4">
                                <h2 className="fw-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                                    {editJobId ? 'Edit Job Listing' : 'Post a New Job'}
                                </h2>
                                <p style={{ color: 'var(--text-secondary)' }}>
                                    {editJobId
                                        ? 'Update the job details below'
                                        : 'Fill in the details below to create a new job listing'
                                    }
                                </p>
                            </div>

                            <JobForm
                                initialData={existingJob || {}}
                                onSubmit={handleSubmit}
                                onCancel={handleCancel}
                                isEditing={!!editJobId}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PostJob;
