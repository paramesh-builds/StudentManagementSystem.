import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { authLogin } from '../Services/authSerivce';
import  {useAuth}  from '../Context/useAuth';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import ErrorAlert from '../Component/ReusableComponents/ErrorAlert';
import API_BASE_URL from '../Services/api';


function Login() {
  const BACKEND_URL = API_BASE_URL.replace(/\/api\/?$/, "");
  const navigate = useNavigate()
  const { login } = useAuth();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [searchParams] = useSearchParams();

  const  [formData , setFormData] = useState({
    username : "",
    password : ""
  });
  const oauthError = searchParams.get("oauthError");

  React.useEffect(() => {
    if (oauthError === "account_not_available") {
        setError("This Google account cannot be used. It may already be registered with a local account.");
    }
}, [oauthError]);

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
      await authLogin(formData);
      const authenticated = await login();

      if (!authenticated) {
          throw new Error("Unable to establish authentication");
      }

      navigate("/home");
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
                  <div className="text-center my-3">
                    <span className="text-muted">OR</span>
                  </div>

                  <button type='button'
                          className='btn btn-outline-dark w-100 d-flex justify-content-center align-items-center gap-2'
                          onClick={()=>{
                            window.location.href =`${BACKEND_URL}/oauth2/authorization/google`
                          }}
                   >
                    <span className="fw-bold text-primary fs-5">G</span>
                    Sign in with Google
                  </button>

                </form>
              </div>
            </div>
          </div>
        </div>
    </div>
  )
}

export default Login