import React from 'react';
import { MdTrendingUp, MdPeople, MdPayment, MdFitnessCenter } from 'react-icons/md';

const StatsCards = ({ stats }) => {
  const cards = [
    {
      title: 'Total Users',
      value: stats?.totalUsers || 0,
      icon: MdPeople,
      color: '#3498db',
    },
    {
      title: 'Total Gyms',
      value: stats?.totalGyms || 0,
      icon: MdFitnessCenter,
      color: '#e74c3c',
    },
    {
      title: 'Total Revenue',
      value: `$${stats?.totalRevenue?.toFixed(2) || '0.00'}`,
      icon: MdPayment,
      color: '#2ecc71',
    },
    {
      title: 'Active Members',
      value: stats?.activeMembers || 0,
      icon: MdTrendingUp,
      color: '#f39c12',
    },
  ];

  return (
    <div className="stats-cards-container">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <div key={index} className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: card.color }}>
              <Icon size={24} color="white" />
            </div>
            <div className="stat-content">
              <p className="stat-title">{card.title}</p>
              <h3 className="stat-value">{card.value}</h3>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatsCards;
