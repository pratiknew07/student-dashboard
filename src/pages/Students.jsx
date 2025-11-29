import React, { useState } from 'react';
import StudentTable from '../components/StudentTable';
import { studentsData } from '../data/studentsData';

const Students = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStudents = studentsData.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: '20px' }}>
      <h2>Students</h2>
      <input
        type="text"
        placeholder="Search students..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ marginBottom: '20px', padding: '10px', width: '100%' }}
      />
      <StudentTable students={filteredStudents} />
    </div>
  );
};

export default Students;



