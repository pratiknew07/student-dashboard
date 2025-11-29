import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const PieChart = ({ students }) => {
  const passCount = students.filter((s) => s.status === 'Pass').length;
  const failCount = students.filter((s) => s.status === 'Fail').length;

  const data = {
    labels: ['Pass', 'Fail'],
    datasets: [
      {
        data: [passCount, failCount],
        backgroundColor: ['rgba(72, 187, 120, 0.8)', 'rgba(245, 101, 101, 0.8)'],
        borderColor: ['rgba(72, 187, 120, 1)', 'rgba(245, 101, 101, 1)'],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          font: { size: 14 },
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.8)',
        padding: 12,
        borderRadius: 8,
      },
    },
  };

  return (
    <div className="card">
      <h3 className="card-title">Pass/Fail Status</h3>
      <div className="chart-container">
        <Pie data={data} options={options} />
      </div>
    </div>
  );
};

export default PieChart;
