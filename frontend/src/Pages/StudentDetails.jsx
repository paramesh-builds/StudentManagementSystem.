import React from 'react';
import { useParams } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useOutletContext } from 'react-router-dom';
import './StudentDetails.css';

function StudentDetails() {
    const { students} = useOutletContext();
    const navigate  = useNavigate();
    const { sid } = useParams();

    const student = students.find((s) => String(s.studentId) === sid); //the id ,  we recice as String 

    if (!student) {
        return (
            <div className='container py-5 text-center'>
                <h3 className="fw-bold">Student Not Found</h3>
                <p className="text-muted">
                    The requested student does not exist.
                </p>
                 
                 <button 
                 className='btn btn-primary'
                 onClick={()=> navigate('/students')}>
                    Back to Students
                 </button>
            </div>
        );
    }

    //student gpa
    const gpa = Number(student.studentGpa) || 0;
    const percentage = Math.min(Math.max(gpa * 10 , 0) , 100);

    //student initialies
    const initials = student.studentName
                     .trim()
                     .split(/\s+/)
                     .map(word => word[0])
                     .slice(0,2)
                     .join('')
                     .toUpperCase();

    return (
        <div className='container py-5'>
           {/* Page Header */}
           <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
            <div>
                <h2 className="fw-bold mb-1">Student Profile</h2>
                <p className="text-muted mb-0">
                    View student academic information
                </p>

                <button className=' btn btn-outline-secondary'
                        onClick={()=>navigate('/students')}>
                            Back to Students
                </button>
            </div>
             {/* Profile Header */}
             <div className='border border-0 shadow-sm mb-4'>
                <div className='card-body p-4'>
                    <div className='d-flex align-items-center gap-3'>
                        <div className="profile-avatar">
                            {initials}
                        </div>

                        <div>
                            <h3 className="fw-bold mb-1">
                                {student.studentName}
                            </h3>
                            <p className="text-muted mb-0">
                                Student ID: {student.studentId}
                            </p>
                        </div>

                    </div>
                </div>
             </div>
           </div>

            {/* Academic Information */}

            <h5 className="fw-bold mb-3">
                Academic Information
            </h5>

            <div className='row g-4'>
                {/* email */}
                <div className="col-md-6">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body p-4">
                            <p className="text-muted mb-2">
                                Email Address
                            </p>
                            <h5 className="mb-0 text-break">
                                {student.studentEmail}
                            </h5>
                        </div>
                    </div>
                </div>
                
                {/* Major */}
                <div className="col-md-6">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body p-4">
                            <p className="text-muted mb-2">
                                Major
                            </p>
                            <h5 className="mb-0">
                                {student.studentMajor}
                            </h5>
                        </div>
                    </div>
                </div>

                {/* Gpa */}
                <div className="col-md-6">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body p-4">
                            <p className="text-muted mb-2">
                                Grade Point Average

                            </p>

                             <h2 className="fw-bold text-success">
                                {gpa.toFixed(2)}
                                <small className="text-muted fs-6">
                                    {' '}/ 10
                                </small>
                            </h2>

                            <div className='progress' style={{height : "10px"}}>
                                <div
                                   className='progress-bar text-success'
                                   style={{width : `${percentage}%`}}
                                   aria-valuenow={percentage}
                                   aria-valuemin="0"
                                   aria-valuemax="100"
                                >

                                </div>

                                <small className="text-muted mt-2 d-block">
                                    {percentage.toFixed(0)}% GPA progress
                                </small>
                            </div>

                        </div>
                    </div>
                </div>

                {/* Edit */}
                <div className='d-flex justify-content-end mt-3'
                   >

                    <button className='btn btn-primary'
                           onClick={()=>navigate(`/students/edit/${student.studentId}`)}>
                            Edit Student
                    </button>
                    
                </div>
            </div>
        </div>
    );
}

export default StudentDetails;
