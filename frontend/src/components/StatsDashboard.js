import React, { useState, useEffect } from 'react';
import './StatsDashboard.css';
import { apiService } from '../services/apiService';

const StatsDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await apiService.getStats();
        // Backend returns stats directly
        setStats(response);
      } catch (err) {
        setError(err.message || 'Failed to fetch statistics');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();

    // Optional: Refresh stats every 30 seconds for real-time updates
    const interval = setInterval(fetchStats, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="stats-dashboard-container">
        <div className="loading">Loading statistics...</div>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="stats-dashboard-container">
        <div className="error">Error loading statistics: {error || 'No data available'}</div>
      </div>
    );
  }

  // Define stats cards configuration
  const statsCards = [
    {
      label: 'Total Patients',
      value: stats.totalPatients || 0,
      description: 'Registered patients in the system',
      icon: '👥',
      primary: true
    },
    {
      label: 'Total Records',
      value: stats.totalRecords || 0,
      description: 'Medical records on blockchain',
      icon: '📋',
      primary: false
    },
    {
      label: 'Total Consents',
      value: stats.totalConsents || 0,
      description: 'Total consent agreements',
      icon: '📝',
      primary: false
    },
    {
      label: 'Active Consents',
      value: stats.activeConsents || 0,
      description: 'Currently active consents',
      icon: '✅',
      primary: false
    },
    {
      label: 'Pending Consents',
      value: stats.pendingConsents || 0,
      description: 'Awaiting approval',
      icon: '⏳',
      primary: false
    },
    {
      label: 'Transactions',
      value: stats.totalTransactions || 0,
      description: 'Blockchain transactions recorded',
      icon: '🔗',
      primary: true
    }
  ];

  return (
    <div className="stats-dashboard-container">
      <h2>Platform Statistics</h2>
      
      <div className="stats-grid">
        {statsCards.map((stat, index) => (
          <div key={index} className={`stat-card ${stat.primary ? 'primary' : ''}`}>
            <div className="stat-label">
              <span style={{ marginRight: '0.5rem' }}>{stat.icon}</span>
              {stat.label}
            </div>
            <div className="stat-value">{stat.value.toLocaleString()}</div>
            <div className="stat-description">{stat.description}</div>
          </div>
        ))}
      </div>

      {/* Additional stats summary */}
      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        background: 'white', 
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
      }}>
        <h3 style={{ marginBottom: '1rem', color: '#333' }}>Platform Summary</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>
          <div>
            <strong>Consent Approval Rate:</strong>{' '}
            {stats.totalConsents > 0 
              ? `${Math.round((stats.activeConsents / stats.totalConsents) * 100)}%`
              : 'N/A'}
          </div>
          <div>
            <strong>Records per Patient:</strong>{' '}
            {stats.totalPatients > 0 
              ? (stats.totalRecords / stats.totalPatients).toFixed(1)
              : 'N/A'}
          </div>
          <div>
            <strong>Data Status:</strong>{' '}
            <span style={{ color: '#388e3c' }}>🟢 Live</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsDashboard;
