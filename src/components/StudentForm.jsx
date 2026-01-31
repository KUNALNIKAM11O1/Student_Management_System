
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

const StudentForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = !!id;

    const [student, setStudent] = useState({
        name: '',
        email: '',
        course: '',
        fees: '',
        status: 'Active',
        joiningDate: new Date().toISOString().split('T')[0]
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Courses dropdown options
    const courses = ['HTML', 'CSS', 'Javascript', 'React'];

    useEffect(() => {
        if (isEdit) {
            fetchStudent();
        }
    }, [id]);

    const fetchStudent = async () => {
        try {
            const response = await api.get(`/${id}`);
            setStudent(response.data);
        } catch (err) {
            setError('Failed to fetch student details.');
        }
    };

    const handleChange = (e) => {
        setStudent({ ...student, [e.target.name]: e.target.value });
    };

    const validate = async () => {
        if (!student.name || !student.email || !student.course || !student.fees || !student.joiningDate) {
            setError('All fields are required.');
            return false;
        }
        if (Number(student.fees) <= 0) {
            setError('Fees must be greater than 0.');
            return false;
        }

        // Email Uniqueness Check
        // If Adding, check if email exists. If Editing, check if email exists and ID is different.
        // JSON Server supports filtering ?email=...
        try {
           const res = await api.get(`?email=${student.email}`);
           const existing = res.data;
           if (existing.length > 0) {
               // If adding, any match is bad.
               // If editing, match is bad ONLY if it's not the current student.
               if (!isEdit) {
                   setError('Email already exists.');
                   return false;
               } else {
                   const other = existing.find(s => s.id != id); // loose comparison for string/number id
                   if (other) {
                       setError('Email already exists.');
                       return false;
                   }
               }
           }
        } catch (err) {
            console.error(err);
             // Proceed with caution or block? Let's block.
             setError('Error validating email.');
             return false;
        }

        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        const isValid = await validate();
        if (!isValid) {
            setLoading(false);
            return;
        }

        try {
            if (isEdit) {
                await api.put(`/${id}`, student); // Using PUT for full update
            } else {
                await api.post('/', student);
            }
            navigate('/');
        } catch (err) {
            setError('Failed to save student.');
            setLoading(false);
        }
    };

    return (
        <div className="container mt-4">
            <div className="card shadow-sm">
                <div className="card-header bg-primary text-white">
                    <h3>{isEdit ? 'Edit Student' : 'Add Student'}</h3>
                </div>
                <div className="card-body">
                    {error && <div className="alert alert-danger">{error}</div>}
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Name</label>
                            <input type="text" className="form-control" name="name" value={student.name} onChange={handleChange} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Email</label>
                            <input type="email" className="form-control" name="email" value={student.email} onChange={handleChange} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Course</label>
                            <select className="form-select" name="course" value={student.course} onChange={handleChange}>
                                <option value="">Select Course</option>
                                {courses.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Fees</label>
                            <input type="number" className="form-control" name="fees" value={student.fees} onChange={handleChange} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Joining Date</label>
                            <input type="date" className="form-control" name="joiningDate" value={student.joiningDate} onChange={handleChange} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Status</label>
                            <select className="form-select" name="status" value={student.status} onChange={handleChange}>
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                        </div>
                        <button type="submit" className="btn btn-success me-2" disabled={loading}>
                            {loading ? 'Saving...' : (isEdit ? 'Update' : 'Save')}
                        </button>
                        <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>Cancel</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default StudentForm;
