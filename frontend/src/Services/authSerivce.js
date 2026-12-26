import API_BASE_URL from './api';
import { getCsrfToken } from './csrfService';

export async function authRegister(userData) {
  const response = await fetch(`${API_BASE_URL}/register`,{
      method :"POST",
      credentials: "include",
      headers:{
        "Content-Type": "application/json",
        "X-XSRF-TOKEN": getCsrfToken()
      },
      body : JSON.stringify(userData)
    })
    
    if(!response.ok){
      const errorData = await response.json();
      throw new Error(errorData.message || "Registration failed");
    }

    const data = await response.text();

    return data; // like "Registration Success
}

export async function authLogin(userData) {
  const response = await fetch(`${API_BASE_URL}/login`,{
      method :"POST",
      credentials: "include",
      headers:{
        "Content-Type": "application/json",
        "X-XSRF-TOKEN": getCsrfToken()
      },
      body : JSON.stringify(userData)
    })
    
    if(!response.ok){
      const errorData  =  await response.json();
      throw new Error(errorData.message || "Login failed");
    }

    const message = await response.text();
    return message;
}

