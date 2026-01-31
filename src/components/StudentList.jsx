
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const StudentList = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Filters & Search State
    const [search, setSearch] = useState('');
    const [filterCourse, setFilterCourse] = useState('');
    const [filterStatus, setFilterStatus] = useState('');
    
    // Stats State
    const [stats, setStats] = useState({
        total: 0,
        active: 0,
        totalFees: 0
    });

    useEffect(() => {
        loadStudents();
    }, []);

    useEffect(() => {
        calculateStats();
    }, [students]);

    const loadStudents = async () => {
        try {
            const response = await api.get('/');
            setStudents(response.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch data.');
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this student permanently?')) {
            try {
                await api.delete(`/${id}`);
                setStudents(students.filter(s => s.id !== id));
            } catch (err) {
                alert('Failed to delete student.');
            }
        }
    };

    const calculateStats = () => {
        const total = students.length;
        const activeCount = students.filter(s => s.status === 'Active').length;
        // Total fees collected (Active only)
        const totalFees = students
            .filter(s => s.status === 'Active')
            .reduce((sum, s) => sum + Number(s.fees), 0);
        
        setStats({ total, active: activeCount, totalFees });
    };

    // Derived state for display
    const filteredStudents = students.filter(student => {
        const matchesSearch = student.name.toLowerCase().includes(search.toLowerCase()) || 
                              student.email.toLowerCase().includes(search.toLowerCase());
        const matchesCourse = filterCourse ? student.course === filterCourse : true;
        const matchesStatus = filterStatus ? student.status === filterStatus : true;
        
        return matchesSearch && matchesCourse && matchesStatus;
    });

    const courses = ['HTML', 'CSS', 'Javascript', 'React'];

    if (loading) return <div className="text-center mt-5"><div className="spinner-border" role="status"></div></div>;
    if (error) return <div className="alert alert-danger mt-5">{error}</div>;

    return (
        <div className="container">
            {/* Stats Cards */}
            <div className="row mb-4">
                <div className="col-md-4">
                    <div className="card bg-info text-white">
                        <div className="card-body text-center">
                            <h5>Total Students</h5>
                            <h3>{stats.total}</h3>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card bg-success text-white">
                        <div className="card-body text-center">
                            <h5>Active Students</h5>
                            <h3>{stats.active}</h3>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card bg-warning text-dark">
                        <div className="card-body text-center">
                            <h5>Total Fees (Active)</h5>
                            <h3>₹{stats.totalFees.toLocaleString()}</h3>
                        </div>
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="row mb-3 g-2">
                <div className="col-md-4">
                    <input 
                        type="text" 
                        className="form-control" 
                        placeholder="Search by Name or Email" 
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <div className="col-md-3">
                    <select className="form-select" value={filterCourse} onChange={(e) => setFilterCourse(e.target.value)}>
                        <option value="">All Courses</option>
                        {courses.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>
                <div className="col-md-3">
                    <select className="form-select" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                        <option value="">All Status</option>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>
                </div>
                <div className="col-md-2 text-end">
                     <Link to="/add" className="btn btn-primary w-100">+ Add New</Link>
                </div>
            </div>

            {/* Table */}
            <div className="table-responsive shadow-sm">
                <table className="table table-hover align-middle">
                    <thead className="table-dark">
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Course</th>
                            <th>Fees</th>
                            <th>Status</th>
                            <th>Joining Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredStudents.length > 0 ? filteredStudents.map(student => (
                            <tr key={student.id} className={student.status === 'Inactive' ? 'table-danger' : ''} style={{color: student.status === 'Inactive' ? 'red' : 'inherit'}}>
                                <td>{student.name}</td>
                                <td>{student.email}</td>
                                <td><span className="badge bg-secondary">{student.course}</span></td>
                                <td>₹{Number(student.fees).toLocaleString()}</td>
                                <td>
                                    <span className={`badge ${student.status === 'Active' ? 'bg-success' : 'bg-danger'}`}>
                                        {student.status}
                                    </span>
                                </td>
                                <td>{student.joiningDate}</td>
                                <td>
                                    <Link to={`/edit/${student.id}`} className="btn btn-sm btn-outline-primary me-2">Edit</Link>
                                    <button onClick={() => handleDelete(student.id)} className="btn btn-sm btn-outline-danger">Delete</button>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan="7" className="text-center">No students found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default StudentList;
