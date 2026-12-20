import React, { useState } from 'react'
import { authLogin } from '../Services/authSerivce';
import  {useAuth}  from '../Context/useAuth';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import ErrorAlert from '../Component/ReusableComponents/ErrorAlert';

function Login() {
  const navigate = useNavigate()
  const { login } = useAuth();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  
  const  [formData , setFormData] = useState({
    username : "",
    password : ""
  });

  function handleChange(e){
    setFormData(
      prev => ({
        ...prev , [e.target.name] : e.target.value
      })
    )
  }
  async function handleSubmit(event){
    event.preventDefault();
    setLoading(true);
    setError("");
    try{
      const token = await authLogin(formData);
      login(token);
      navigate('/home');
    }
    catch(error){
      setError(error.message);
    }
    finally{
      setLoading(false);
    }
  }

  return (
    <div className='conatiner mt-5'>
        <div className="row mx-2 justify-content-center align-items-center">
          <div className='col-md-8 col-lg-4'>
            <div className='card shadow'>
              <div className="card-body">
                <h2 className='text-center'>Login</h2>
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
                      {loading ? "Login..." : "Login"}
                  </button>

                  <p className='text-center'>
                    Don't have an account?{" "}
                    <Link to="/register" className="text-decoration-none">
                      Create account
                    </Link>
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
    </div>
  )
}

export default Login