import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../Context/useAuth'

function QuickActions() {

    const navigate = useNavigate();
    const { role } = useAuth();
    return (
        <div>
            <div className='my-4'>
                <h2>Quick Actions</h2>
                <div className='row d-flex'>

                    {/* Stundets card */}
                   { role === "ADMIN" &&
                      <div className='col-12 col-md-4 mb-3'>
                        <div className='card shadow-sm h-100'>
                            <div className='card-body'>

                                 <div className='card-title'>
                                    <button className='btn btn-primary' onClick={()=>{ navigate('/add-student')}}> Add Student</button>
                                 </div>

                                  <h5 className='card-text'>Register Student</h5>
                            </div>
                        </div>
                    </div>
                   }

                    {/* gpaAvergae card */}

                    <div className='col-12 col-md-4 mb-3'>
                        <div className='card shadow-sm h-100'>
                            <div className='card-body'>
                                <div className='card-title'>
                                    <button className='btn btn-primary' onClick={()=>navigate('/students')}> View Student</button>
                                 </div>

                                  <h5 className='card-text'>Browse records</h5>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default QuickActions