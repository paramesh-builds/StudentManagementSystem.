import React from 'react'

function DashboardStats({totalStudents, gpaAverage , totalMajors}) {
  return (
    <div className='container my-5'>
        <div className='row '>

            {/* Stundets card */}
            <div className='col-12 col-md-4 mb-3'>
                <div className='card shadow-sm h-100'>
                    <div className='card-body'>
                        <h5 className='card-title'>Total Students</h5>
                        <h2 className='card-text'>{totalStudents}</h2>
                    </div>
                </div>
            </div>

            {/* gpaAvergae card */}

            <div className='col-12 col-md-4 mb-3'>
                <div className='card shadow-sm h-100'>
                    <div className='card-body'>
                        <h5 className='card-title'>Average GPA</h5>
                        <h2 className='card-text'>{gpaAverage}</h2>
                    </div>
                </div>
            </div>
            {/* total Majores */}
            <div className='col-12 col-md-4 mb-3'>
                <div className='card shadow-sm h-100'>
                    <div className='card-body'>
                        <h5 className='card-title'>Majors</h5>
                        <h2 className='card-text'>{totalMajors}</h2>
                    </div>
                </div>
            </div>

        </div>
    </div>
  )
}

export default DashboardStats