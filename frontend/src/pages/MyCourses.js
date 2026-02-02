import React, { useEffect, useState } from "react";
import API from "../api";

const MyCourses = () => {
  const [enrollments, setEnrollments] = useState([]);

  useEffect(() => {
    const fetchEnrollments = async () => {
      const token = localStorage.getItem("token");
      const res = await API.get("/enrollments/statistics", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEnrollments(res.data);
    };
    fetchEnrollments();
  }, []);

  return (
    <div>
      <h2>My Enrollments</h2>
      <ul>
        {enrollments.map(e => (
          <li key={e._id}>
            Course ID: {e._id}, Total Students: {e.totalStudents}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MyCourses;
