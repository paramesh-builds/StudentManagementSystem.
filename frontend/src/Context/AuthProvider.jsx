import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import API_BASE_URL from "../Services/api";
import { getCsrfToken, setCsrfToken } from "../Services/csrfService";

function AuthProvider({children}) {

    const [isAuthenticated ,setIsAuthenticated] = useState(false);
    const [username , setUsername] = useState("")
    const [role , setRole] = useState("")
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState("");

    async function initializeCsrf() {
        const response = await fetch(`${API_BASE_URL}/csrf`,{
            credentials:"include" // to handle cookies in backend(Xsrf-token)
        });

        if(!response.ok){
            throw new Error("Failed to initialize CSRF token");
        }

        const data = await response.json();

        setCsrfToken(data.token);
    }

   async function login() {
       await initializeCsrf();
       return checkAuth();
   }

    async function logout() {
        try{
           const respone = await fetch(`${API_BASE_URL}/logout`,{
                method : "POST",
                credentials : "include",
                headers: {
                       "X-XSRF-TOKEN": getCsrfToken()
                }
            });

            if(!respone.ok){
                throw new Error("Logout Failed");
            }

            setIsAuthenticated(false);
            setUsername("");
            setRole("");

            await initializeCsrf();
        }
        catch(error){
            setError(error.message);
        }
    }

     async function checkAuth() {
            setLoading(true);
            setError("");
            try{
                const response = await fetch(`${API_BASE_URL}/auth/me`,{
                    credentials: "include"
                })

                if(!response.ok){
                    throw new Error("Not authenticated");
                }
                const user = await response.json();

                setUsername(user.username)
                setRole(user.role);
                setIsAuthenticated(true);

                //to know authications is happpend
                return true;
            }
            catch(error){
                setError(error.message);
                setIsAuthenticated(false);
                setUsername("");
                setRole("");

                //confirm authication fails
                return false;
            }
            finally{
                setLoading(false);
            }
        }

    useEffect(()=>{
        async function initializeApp() {
            try{
                await initializeCsrf();
                await checkAuth();
            }catch(error){
                setError(error.message);
                setLoading(false);
            }
        }
        initializeApp();
    },[])

    return (
    <div>
        <AuthContext.Provider
        value={{
            isAuthenticated,
            username,
            role,
            loading,
            error,
            login,
            logout
        }}
        >
           {children}
        </AuthContext.Provider>
    </div>
    )
}
export default AuthProvider

// We want this sequence instead:
// 1. React starts.
// 2. React calls GET /api/csrf.
// 3. Backend generates/loads the CSRF token and sets the XSRF-TOKEN cookie.
// 4. React checks authentication using /api/auth/me.
// Why this order? Because the browser needs the CSRF cookie before React tries to read it.
