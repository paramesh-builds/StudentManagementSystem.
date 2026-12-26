import React from 'react'
import { Navigate , Outlet, useOutletContext } from 'react-router-dom';
import {useAuth}  from '../Context/useAuth';

function ProtectedRoute({allowedRoles}) {
  const {isAuthenticated , role , loading} = useAuth();
  const outletContext  = useOutletContext();

  if (loading) {
      return <p>Checking authentication...</p>;
  }

  if (!isAuthenticated) {
      return <Navigate to='/login' replace />;
  }
  if(allowedRoles && !allowedRoles.includes(role)){
    return <h3>You are not allowed to access this page.</h3>;
  }
  return <Outlet context={outletContext}/>
}

export default ProtectedRoute