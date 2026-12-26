import React from 'react'
import { Carousel } from 'bootstrap/dist/js/bootstrap.bundle.min';
import { useEffect, useRef } from 'react';
import StudentTable from '../Component/ReusableComponents/StudentTable'
import DashboardStats from '../Component/DashBoard/DashboardStats';
import MajorDistribution from '../Component/DashBoard/MajorDistribution';
import QuickActions from '../Component/DashBoard/QuickActions';
import { useOutletContext } from 'react-router-dom';
// import images

function Home() {
  const { students } = useOutletContext();
  const carouselRef = useRef(null);

    useEffect(() => {
        const carousel = new Carousel(carouselRef.current, {
            interval: 3000,
            pause: 'hover',
            ride: 'carousel',
            wrap: true
        });

        carousel.cycle();

        return () => {
            carousel.dispose();
        };

    }, []);

    //caclarong the gpa average
    const gpas = students.map(student => Number(student.studentGpa));

    const totalgpa = gpas.reduce((num , acc)=>
      acc+num
    , 0);

    const average = gpas.length > 0 ?totalgpa/gpas.length : 0;


    //caculating the unique majors
    const studentsMajors = students.map(student => student.studentMajor);

    const uniqueStudentMajors  = [...new Set(studentsMajors)];



    //Recenet Students for displaying at Home page
    const recentStudents = [...students]
                           .sort((a,b)=> b.studentId - a.studentId)
                           .slice(0,5);


    const majorsCount = students.reduce((acc, student) => {
        const major = student.studentMajor;

        acc[major] = (acc[major] || 0) + 1;

        return acc;
    }, {});
  return (
    <>
      <div
        id="dashboardCarousel"
        className="carousel slide"
        ref={carouselRef}
      >
        {/* Indicators */}
        <div className='carousel-indicators' >
          <button
          type="button"
          data-bs-target="#dashboardCarousel"
          data-bs-slide-to="0"
          className="active"
          aria-current="true"
          aria-label="Slide 1"
        ></button>

          <button 
          type="button"
          data-bs-target="#dashboardCarousel"
          data-bs-slide-to="1"
          aria-label="Slide 2"
          >  
          </button>

          <button 
          type="button"
          data-bs-target="#dashboardCarousel"
          data-bs-slide-to="2"
          aria-label="Slide 3"
          >  
          </button>
        </div>

        <div className="carousel-inner">

            <div className='carousel-item active'>
                 <img 
                 src="/images/college.png" 
                 className='d-block w-100  dashboard-image'
                 alt="university campus" />

                 <div className="carousel-caption text-white">
                    <h2>Welcome to Student Management System</h2>
                    <p>Manage your academic journey efficiently.</p>
                 </div>
            </div>

            <div className='carousel-item'>
              <img  
                 src="/images/students.png" 
                 className='d-block w-100 dashboard-image'
                 alt="Students in campus" />

                 <div className="carousel-caption text-white">
                    <h2>Manage Students</h2>
                    <p>View, add and update student information.</p>
                 </div>
            </div>

            <div className='carousel-item'>
              <img 
                 src="/images/library.png" 
                 className='d-block w-100 dashboard-image'
                 alt="library in Campus" />

                 <div className="carousel-caption text-white">
                    <h2>Explore Your Digital Library</h2>
                    <p>Discover books, access learning resources, and expand your knowledge.</p>
                 </div>
            </div>
            
        </div>

        <div>
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#dashboardCarousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon"></span>
          </button>

          <button 
             className='carousel-control-next'
             type='button'
             data-bs-target ="#dashboardCarousel"
             data-bs-slide="next"
          >
            <span className='carousel-control-next-icon'></span>

          </button>

        </div>
      </div>

        <DashboardStats
           totalStudents = {students.length}
           gpaAverage={average.toFixed(2)}
           totalMajors={uniqueStudentMajors.length}
        />

        <div className='row g-4 mt-5 mb-4'>
          <div  className='col-12 col-lg-7'>
            <MajorDistribution
              majorsCount={majorsCount}
              totalStudents={students.length}
            />
            </div>
            <div className='col-12 col-lg-5'>
              <QuickActions 
            />
          </div>
          
        </div><br />
        
        <h2 className='bold'>Recent Added Students</h2>
        <StudentTable
           students = {recentStudents}
           totalStudents={students.length}
           showActions={false}
        /><br></br>
    </>
  )
}

export default Home


// Carousel
//  ├── Carousel Indicators
//  │    ├── Slide 1 button
//  │    ├── Slide 2 button
//  │    └── Slide 3 button
//  │
//  ├── Carousel Inner
//  │    ├── Carousel Item (active)
//  │    ├── Carousel Item
//  │    └── Carousel Item
//  │
//  ├── Previous Control
//  └── Next Control


// <div className='carousel-item active'>
//               <div className='bg-primary text-white p-5 text-center'>
//                 <h2>Welcome to Student Management System</h2>
//                 <p>Manage your academic journey efficiently.</p>
//               </div>
//             </div>

//             <div className='carousel-item'>
//               <div className='bg-success text-white p-5 text-center'>
//                 <h2>Manage Students</h2>
//                 <p>View, add and update student information.</p>
//               </div>
//             </div>

//             <div className='carousel-item'>
//               <div className='bg-dark text-white p-5 text-center'>
//                  <h2>Track Academic Performance</h2>
//                  <p>Keep track of student academic records.</p>
//               </div>
//             </div>