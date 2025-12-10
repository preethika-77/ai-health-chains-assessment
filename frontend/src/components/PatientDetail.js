import React, { useState, useEffect } from 'react';
import './PatientDetail.css';
import { apiService } from '../services/apiService';

const PatientDetail = ({ patientId, onBack }) => {
  const [patient, setPatient] = useState(null);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPatientData = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch patient data and records in parallel
        const [patientResponse, recordsResponse] = await Promise.all([
          apiService.getPatient(patientId),
          apiService.getPatientRecords(patientId)
        ]);
        
        // Backend returns patient directly and { records: [...] }
        setPatient(patientResponse);
        setRecords(recordsResponse.records || []);
      } catch (err) {
        setError(err.message || 'Failed to fetch patient data');
      } finally {
        setLoading(false);
      }
    };

    if (patientId) {
      fetchPatientData();
    }
  }, [patientId]);

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Format date with time
  const formatDateTime = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Get record type class name
  const getRecordTypeClass = (type) => {
    if (!type) return '';
    const typeLower = type.toLowerCase();
    if (typeLower.includes('diagnostic') || typeLower.includes('imaging')) return 'diagnostic';
    if (typeLower.includes('treatment') || typeLower.includes('surgery')) return 'treatment';
    if (typeLower.includes('lab')) return 'lab';
    return 'diagnostic';
  };

  // Truncate description for display
  const truncateDescription = (text, maxLength = 200) => {
    if (!text) return 'No description available';
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + '...';
  };

  if (loading) {
    return (
      <div className="patient-detail-container">
        <div className="loading">Loading patient details...</div>
      </div>
    );
  }

  if (error || !patient) {
    return (
      <div className="patient-detail-container">
        <div className="error">Error loading patient: {error || 'Patient not found'}</div>
        <button onClick={onBack} className="back-btn">Back to List</button>
      </div>
    );
  }

  return (
    <div className="patient-detail-container">
      <div className="patient-detail-header">
        <button onClick={onBack} className="back-btn">← Back to List</button>
      </div>

      <div className="patient-detail-content">
        {/* Patient Information Section */}
        <div className="patient-info-section">
          <h2>Patient Information</h2>
          <div className="patient-info-grid">
            <div className="info-item">
              <span className="info-label">Full Name</span>
              <span className="info-value">{patient.name}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Patient ID</span>
              <span className="info-value">{patient.patientId}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Email</span>
              <span className="info-value">{patient.email}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Date of Birth</span>
              <span className="info-value">{formatDate(patient.dateOfBirth)}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Gender</span>
              <span className="info-value">{patient.gender}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Phone</span>
              <span className="info-value">{patient.phone}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Address</span>
              <span className="info-value">{patient.address}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Wallet Address</span>
              <span className="info-value wallet">{patient.walletAddress || 'Not connected'}</span>
            </div>
          </div>
        </div>

        {/* Medical Records Section */}
        <div className="patient-records-section">
          <h2>Medical Records ({records.length})</h2>
          {records.length === 0 ? (
            <div className="placeholder">
              <p>No medical records found for this patient</p>
            </div>
          ) : (
            <div className="records-list">
              {records.map((record) => (
                <div key={record.id} className="record-card">
                  <div className="record-header">
                    <div>
                      <div className="record-title">{record.title}</div>
                    </div>
                    <span className={`record-type ${getRecordTypeClass(record.type)}`}>
                      {record.type}
                    </span>
                  </div>
                  <p className="record-description">
                    {truncateDescription(record.description)}
                  </p>
                  <div className="record-meta">
                    <div className="record-meta-item">
                      <span>📅</span>
                      <span>{formatDateTime(record.date)}</span>
                    </div>
                    <div className="record-meta-item">
                      <span>👨‍⚕️</span>
                      <span>{record.doctor}</span>
                    </div>
                    <div className="record-meta-item">
                      <span>🏥</span>
                      <span>{record.hospital}</span>
                    </div>
                    <span className={`record-status ${record.status}`}>
                      {record.status === 'verified' ? '✓ ' : '⏳ '}
                      {record.status}
                    </span>
                  </div>
                  {record.blockchainHash && (
                    <div className="record-meta" style={{ marginTop: '0.75rem' }}>
                      <div className="record-meta-item" style={{ fontSize: '0.8rem', color: '#999' }}>
                        <span>🔗</span>
                        <span style={{ fontFamily: 'Courier New, monospace', wordBreak: 'break-all' }}>
                          {record.blockchainHash}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientDetail;
