import React, {  useState } from 'react'
import { addStudent } from '../Services/studentServices';
import SuccessAlert from '../Component/ReusableComponents/SuccessAlert';
import ErrorAlert from '../Component/ReusableComponents/ErrorAlert';
import LoadingSpinner from '../Component/ReusableComponents/LoadingSpinner';
import { useOutletContext } from 'react-router-dom';

function AddStudent() {

  const { setStudents } = useOutletContext();

  const [newStudent, setNewStudent] = useState({
    studentName: "",
    studentEmail: "",
    studentMajor: "",
    studentGpa: ""
  });

  const [error,setError]=useState("");
  const [loading, setLoading] = useState(false);
  const [success , setSuccess] = useState("");


  function handleChange(e){
    setNewStudent((prev)=>({...prev,[e.target.name]:  e.target.value}));

    setErrors((prev) =>(
      {
        ...prev,[e.target.name]: ""
      }
    ))
  }

  const [errors, setErrors] = useState({});

  function validateForm(){
    const newErrors = {};
    const namepattern = /^[A-Za-z]+([ '-][A-Za-z]+)*$/;
    const name =newStudent.studentName.trim();
    if(name.length < 3){
      newErrors.studentName =
            "Name must contain at least 3 characters.";
    }
    else if(!namepattern.test(name)){
      newErrors.studentName =
              "Name can contain only letters and spaces.";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(newStudent.studentEmail.trim())){
      newErrors.studentEmail =
            "Please enter a valid email address.";
    }
    if(newStudent.studentMajor.trim() === ""){
      newErrors.studentMajor =
            "Student major is required.";
    }
    const gpa = Number(newStudent.studentGpa);
    if(newStudent.studentGpa === "" || gpa < 0 || gpa >10){
      newErrors.studentGpa =
            "GPA must be between 0 and 10.";
    }
    setErrors(newErrors);

    return Object.keys(newErrors).length === 0; // if true no errors retured otherwise errors
  }

  async function handleSubmit(e){
    e.preventDefault();

    if(!validateForm()){
      return;
    }
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      //create the state for create studdent
      //backnednd may genrate the studentId and it returns the saved student
      const studentToSend = {
          ...newStudent,
          studentGpa: Number(newStudent.studentGpa)
      };

      const createStudent =await addStudent(studentToSend);
      //to fetch latest data from database
      // await refetch();
      setSuccess("Student added successfully!");
      setStudents(prev=>[...prev,createStudent]);

      setNewStudent({
                    studentName: "",
                    studentEmail: "",
                    studentMajor: "",
                    studentGpa: ""
                  });

    }
    catch (error) {
      setError(error.message);
    }
    finally {
      setLoading(false);
   }
  }


  return (
    <div className='container mt-4'>
      <h2>Add Student</h2>
      {error && <ErrorAlert message={error} />}
      {success && <SuccessAlert message={success}/>}

      <form onSubmit={handleSubmit} noValidate>

        <label htmlFor="studentName" className="form-label">Name: </label>
        <input type="text" id='studentName' name='studentName' required className="form-control" value={newStudent.studentName} onChange={handleChange} minLength={3} maxLength={50}/>  
        {errors.studentName && (
              <p className="text-danger">
                  {errors.studentName}
              </p>
          )}

        <label htmlFor="studentEmail" className="form-label">E-mail: </label> 
        <input type="email" id='studentEmail' name='studentEmail' required className="form-control" value={newStudent.studentEmail} onChange={handleChange} 
         maxLength={100}/> 
        {errors.studentEmail && (
              <p className="text-danger">
                  {errors.studentEmail}
              </p>
          )}

        <label htmlFor="studentMajor" className="form-label">Course: </label> 
        <input type="text" id='studentMajor' name='studentMajor' required className="form-control" value={newStudent.studentMajor} onChange={handleChange}/>
        {errors.studentMajor && (
              <p className="text-danger">
                  {errors.studentMajor}
              </p>
          )} <br />

        <label htmlFor="studentGpa" className="form-label">GPA: </label> 
        <input
            type="number"
            id="studentGpa"
            name="studentGpa"
            value={newStudent.studentGpa}
            onChange={handleChange}
            min={0}
            max={10}
            step="0.01"
            required
        /> 
        {errors.studentGpa && (
              <p className="text-danger">
                  {errors.studentGpa}
              </p>
          )} <br />

        <button type="submit" className="btn btn-primary mt-5" disabled={loading}>
            {loading ? 
            <LoadingSpinner color='light' message="Adding Student..."/> 
            : "Add Student"}
        </button>
      </form>
    </div>
  )
}

export default AddStudent


// Operation	Backend response	React handling
// GET	      200 OK +          JSON	response.json()
// POST	      201 Created +      JSON	response.json()
// PUT	      200 OK +           JSON	response.json()
// DELETE	    204 No Content	   Don't call response.json()
