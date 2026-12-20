import React, { useEffect } from 'react'

import API_BASE_URL from './api';
import { data } from 'react-router-dom';

export async function authRegister(userData) {
  const response = await fetch(`${API_BASE_URL}/register`,{
      method :"POST",
      headers:{
        "Content-Type": "application/json"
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
      headers:{
        "Content-Type": "application/json"
      },
      body : JSON.stringify(userData)
    })

    

    if(!response.ok){
      const errorData  =  await response.json();
      throw new Error(errorData.message || "Login failed");
    }
    const token = await response.text();
    return token; // like "Registration Success"
}

