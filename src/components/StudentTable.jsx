import React from 'react';

const StudentTable = ({ students }) => {
  return (
    <div className="card">
      <h3 className="card-title">Student Records</h3>
      <div style={{ overflowX: 'auto' }}>
        <table>
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Attendance (%)</th>
              <th>Marks</th>
              <th>Grade</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr
                key={student.id}
                className={student.status === 'Fail' ? 'fail-row' : 'pass-row'}
              >
                <td style={{ fontWeight: 600 }}>{student.name}</td>
                <td>{student.attendance}%</td>
                <td>{student.marks}</td>
                <td>{student.grade}</td>
                <td>
                  <span
                    className={`status-badge ${
                      student.status === 'Pass' ? 'status-pass' : 'status-fail'
                    }`}
                  >
                    {student.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentTable;
