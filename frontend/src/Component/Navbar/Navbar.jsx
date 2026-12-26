import React from 'react';
import { Link , useNavigate } from 'react-router-dom';
import { useAuth } from '../../Context/useAuth';

function Navbar() {
    const {logout , role} = useAuth();
    const navigate = useNavigate();

    async function handleLogout(){
        try {
          await logout();
        } finally {
            navigate('/login');
        }
    }

    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container">

                <Link className="navbar-brand" to="/home">
                    Student Management
                </Link>

                <div className="navbar-nav">
                    <Link className="nav-link" to="/home">
                        Home
                    </Link>

                    <Link className="nav-link" to="/students">
                        Students
                    </Link>

                    { role === "ADMIN" &&
                         <Link className="nav-link" to="/add-student">
                            Add Student
                        </Link>
                    }

                    <button className="btn btn-outline-danger ms-3"
                            onClick={handleLogout}
                    >
                       Logout
                    </button>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;