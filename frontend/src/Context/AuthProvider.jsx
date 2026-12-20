import { useState } from "react";
import { AuthContext } from "./AuthContext";
import { jwtDecode } from "jwt-decode";

function AuthProvider({children}) {

    const [token ,setToken] = useState(
           ()=>localStorage.getItem("token")
    );

    function login(jwtToken){
        localStorage.setItem("token" ,jwtToken);
        setToken(jwtToken);
    }

    function logout(){
        localStorage.removeItem("token");
        setToken(null);
    }
    const isAuthenticated = Boolean(token);

    const role = token ? jwtDecode(token).role : null;

    console.log(role);

    return (
    <div>
        <AuthContext.Provider
        value={{token , login , logout , isAuthenticated , role}}
        >
           {children}
        </AuthContext.Provider>
    </div>
    )
}
export default AuthProvider
