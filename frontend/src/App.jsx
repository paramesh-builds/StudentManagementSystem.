import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Navbar from './Component/Navbar/Navbar'
import Students from './Pages/Students'
import AddStudent from './Pages/AddStudent'
import StudentDetails from './Pages/StudentDetails'
import EditStudent from './Pages/EditStudent'
import Login from './Pages/Login'
import Register from './Pages/Register'
import ProtectedRoute from './Routes/ProtectedRoute'
import ProtectedLayout from './Routes/ProtectedLayout'

function App() {
    
  return (
    <>
       <div className='container mt-4'>
        <Routes>
          {/* Public Routers  */}
          <Route path='/' element={<Login/>}></Route>
          <Route path='/register' element={<Register/>}></Route>
          <Route path='/login' element={<Login/>}></Route>

          {/* Protected Routes */}
          <Route element={<ProtectedRoute/>}>      
            <Route element={<ProtectedLayout/>}>
            {/* User */}
              <Route path='/home'  element={<Home/>} ></Route>
              <Route path='/students' element={<Students/>}></Route>
              <Route path='/students/:sid' element={<StudentDetails/>}></Route>

              {/* ADMIN */}
              <Route element={<ProtectedRoute allowedRoles={["ADMIN"]}/>}>
                <Route path='/add-student' element={<AddStudent/>}></Route>
                <Route path='/students/edit/:sid' element={<EditStudent/>}></Route>
              </Route>
            </Route>
          </Route>

          <Route path='*' element={<h2>404 - Page Not Found</h2>} />
        </Routes>
       </div>
    </>
  )
}

export default App

