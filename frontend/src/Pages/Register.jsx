import React, { useState } from 'react'
import { Link ,useNavigate} from 'react-router-dom';
import { authRegister } from '../Services/authSerivce';
import ErrorAlert from '../Component/ReusableComponents/ErrorAlert';
import LoadingSpinner from '../Component/ReusableComponents/LoadingSpinner';

function Register() {
  const navigate = useNavigate();
  const  [formData , setFormData] = useState({
    username : "",
    password : ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e){
    setFormData(
      prev => ({
        ...prev , [e.target.name] : e.target.value
      })
    )
  }
  async function handleSubmit(e){
    e.preventDefault();
    setError("");
    setLoading(true);

    try{
      await authRegister(formData);
      navigate('/login');
    }
    catch(error){
       setError(error.message);
    }
    finally{
      setLoading(false);
    }
  }

  return (
    <div className='container mt-5'>
        <div className="row mx-2 justify-content-center align-items-center">
          <div className='col-md-8 col-lg-4'>
            <div className='card shadow'>
              <div className="card-body">
                <h2 className='text-center fw-bold'>Create Account</h2>
                <form onSubmit={handleSubmit}>
                  {error && (
                      <ErrorAlert message={error}/>
                    )}
                  <div>
                    <label htmlFor="username" className='form-label'>
                      Username
                    </label>
                    <input type="text" 
                           id='username' 
                           name='username' 
                           className='form-control'
                           value={formData.username} 
                           onChange={handleChange}
                           required
                           />
                  </div>
                  <div>
                    <label htmlFor="password" className='form-label'>
                      Password
                    </label>
                    <input type="password" 
                           id='password' 
                           name='password' 
                           className='form-control' 
                           value={formData.password} 
                           onChange={handleChange}
                           required
                           />
                  </div>

                    <button
                      type="submit"
                      className="btn btn-primary w-100 my-3"
                      disabled={loading}
                    >
                      {loading ? "Registering..." : "Register"}
                    </button>

                   <p>
                    Already have an account?{" "}
                    <Link to="/login" className='text-decoration-none'>Login</Link>
                   </p>
                </form>
              </div>
            </div>
          </div>
        </div>
    </div>
  )
}

export default Register