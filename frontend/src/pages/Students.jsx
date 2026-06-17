import { useEffect, useState } from "react";
import api from "../services/api";

function Students() {

  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await api.get("/students");
      setStudents(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container mt-5">

      <div className="d-flex justify-content-between align-items-center">
        <h1>Students</h1>

        <button className="btn btn-primary">
          Add Student
        </button>
      </div>

      <table className="table table-bordered table-striped mt-4">

        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>

          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Students;