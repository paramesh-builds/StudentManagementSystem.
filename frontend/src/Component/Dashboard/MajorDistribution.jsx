import React from 'react'
// {Object.entries(majorsCount).map(([major, count]) => (
//             <div key={major}>
//                 <h2>{major}</h2>
//                 <p>{count}</p>
//             </div>
//         ))}
function MajorDistribution({ majorsCount, totalStudents }) {
  return (
    <div className='card p-2 shadow-sm'>
        <h2 className='mb-3'>Major Distribution.</h2>

        {Object.entries(majorsCount).map(([major, count]) => {

            const percentage = (totalStudents > 0) ?
                               (count / totalStudents) * 100 : 0;
            return (
                <div key={major} className='mb-3'>
                    <div className='d-flex flex-wrap justify-content-between align-items-center gap-1 mb-2'>
                        <span className='fw-semibold'>{major}</span>
                        <span>{count} Students ({percentage.toFixed(1)}%)</span>
                    </div>

                    <div className='progress' style={{height:"11px"}}>
                        <div 
                            className='progress-bar '
                            role='progressbar'
                            style={{width : `${percentage}%` }}
                            aria-label={`${major} student distribution`}
                            aria-valuenow={percentage}
                            aria-valuemin="0"
                            aria-valuemax="100"
                            
                        >

                        </div>
                    </div>
                </div>
            )

        })}
    </div>
  )
}

export default MajorDistribution