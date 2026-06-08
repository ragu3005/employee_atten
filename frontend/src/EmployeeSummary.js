// import React, { useEffect, useState } from "react";
// import axios from "axios";

// function EmployeeSummary() {

//   // State create pannrom
//   const [employee, setEmployee] = useState(null);

//   // Loading state
//   const [loading, setLoading] = useState(true);

//   // Error state
//   const [error, setError] = useState("");

//   useEffect(() => {

//     // API call function
//     const fetchEmployee = async () => {

//       try {

//         const response = await axios.get(
//           "http://localhost:5000/api/employee-summary/1"
//         );

//         setEmployee(response.data.data);

//       } catch (err) {

//         setError("Failed to fetch employee");

//       } finally {

//         setLoading(false);
//       }
//     };

//     fetchEmployee();

//   }, []);

//   // Loading
//   if (loading) {
//     return <h2>Loading...</h2>;
//   }

//   // Error
//   if (error) {
//     return <h2>{error}</h2>;
//   }

//   return (
//     <div style={{ padding: "20px" }}>

//       <h1>Employee Attendance Summary</h1>

//       <h3>Name: {employee.name}</h3>

//       <p>Email: {employee.email}</p>

//       <p>Department: {employee.department}</p>

//       <p>
//         Total Present Days:
//         {employee.total_present_days}
//       </p>

//       <p>
//         Total Absent Days:
//         {employee.total_absent_days}
//       </p>

//       <p>
//         Total Overtime Hours:
//         {employee.total_overtime_hours}
//       </p>

//     </div>
//   );
// }

// export default EmployeeSummary;



import React, { useEffect, useState } from "react";
import axios from "axios";

function EmployeeSummary() {

  const [employees, setEmployees] = useState([]);

  useEffect(() => {

    const fetchEmployees = async () => {

      try {

        const response = await axios.get(
          "http://localhost:5000/api/employee-summary"
        );

        setEmployees(response.data.data);

      } catch (error) {

        console.log(error);
      }
    };

    fetchEmployees();

  }, []);

  return (

    <div style={{ padding: "20px" }}>

      <h1>Employee Attendance Summary</h1>

      {
        employees.map((employee) => (

          <div
            key={employee.id}
            style={{
              border: "1px solid black",
              marginBottom: "20px",
              padding: "10px",
            }}
          >

            <h2>{employee.name}</h2>

            <p>Email: {employee.email}</p>

            <p>
              Department:
              {employee.department}
            </p>

            <p>
              Present Days:
              {employee.total_present_days}
            </p>

            <p>
              Absent Days:
              {employee.total_absent_days}
            </p>

            <p>
              Overtime Hours:
              {employee.total_overtime_hours}
            </p>
             <p>
              Attendance Percentage:
               {employee.attendance_percentage}%
              </p>
          </div>
        ))
      }

    </div>
  );
}

export default EmployeeSummary;