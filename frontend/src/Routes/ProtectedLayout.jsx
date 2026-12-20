import { Outlet } from "react-router-dom";
import { getAllStudents } from "../Services/studentServices";
import useFetch from "../Hooks/useFetch";
import LoadingSpinner from "../Component/ReusableComponents/LoadingSpinner";
import ErrorAlert from "../Component/ReusableComponents/ErrorAlert";
import Navbar from "../Component/Navbar/Navbar";

function ProtectedLayout() {

    const {
        data: students,
        setData: setStudents,
        loading,
        error
    } = useFetch(getAllStudents);

    return (
        <>
            <Navbar />

            <div className="container mt-4">

                {loading && (
                    <div className="text-center">
                        <LoadingSpinner color="light-blue" message={"Loading Students..."}/>
                    </div>
                )}

                {error && (
                    <ErrorAlert message={"Unable to load Students! "}/>
                )}

                {!loading && !error  && (
                    <Outlet context={{students,setStudents}}/>
                )}
            </div>
        </>
    );
}

export default ProtectedLayout;
