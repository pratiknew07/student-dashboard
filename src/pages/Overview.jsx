import React from "react";
import KPICard from "../components/KPICards";
import BarChart from "../components/BarChart";
import PieChart from "../components/PieChart";
import LineChart from "../components/LineChart";
import StudentTable from "../components/StudentTable";
import { studentsData, monthlyData } from "../data/studentsData";

const Overview = ({ searchTerm }) => {
  // Filter students based on search term
  const filteredStudents = studentsData.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate KPIs
  const totalStudents = filteredStudents.length || studentsData.length;
  const totalAttendance = (filteredStudents.length ? filteredStudents : studentsData).reduce((sum, s) => sum + s.attendance, 0);
  const totalMarks = (filteredStudents.length ? filteredStudents : studentsData).reduce((sum, s) => sum + s.marks, 0);
  const passStudents = (filteredStudents.length ? filteredStudents : studentsData).filter((s) => s.status === "Pass").length;
  const failStudents = totalStudents - passStudents;

  const kpis = {
    avgAttendance: Math.round(totalAttendance / totalStudents) + "%",
    avgMarks: Math.round(totalMarks / totalStudents),
    passFailCount: `${passStudents} / ${failStudents}`,
  };

  const displayStudents = filteredStudents.length > 0 ? filteredStudents : studentsData;

  return (
    <div className="dashboard-content">
      <div className="kpi-grid">
        <KPICard value={kpis.avgAttendance} label="Average Attendance (%)" />
        <KPICard value={kpis.avgMarks} label="Average Marks" />
        <KPICard value={kpis.passFailCount} label="Pass / Fail Count" />
      </div>
      <div className="charts-grid">
        <BarChart students={displayStudents} />
        <PieChart students={displayStudents} />
        <LineChart monthlyData={monthlyData} />
      </div>
      <StudentTable students={displayStudents} />
    </div>
  );
};

export default Overview;
