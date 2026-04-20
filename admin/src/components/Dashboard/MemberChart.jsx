import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const MemberChart = ({ data = [] }) => {
  const chartData = data.length > 0 ? data : [
    { gym: 'Fitness Hub', members: 120 },
    { gym: 'Power Gym', members: 95 },
    { gym: 'Elite Fitness', members: 150 },
    { gym: 'Strength Zone', members: 110 },
    { gym: 'Yoga Studio', members: 85 },
  ];

  return (
    <div className="member-chart-container">
      <h3>Members per Gym</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="gym" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar 
            dataKey="members" 
            fill="#2ecc71" 
            name="Total Members"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MemberChart;
