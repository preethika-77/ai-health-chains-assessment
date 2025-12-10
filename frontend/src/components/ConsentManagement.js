import React, { useState, useEffect, useCallback } from 'react';
import './ConsentManagement.css';
import { apiService } from '../services/apiService';
import { useWeb3 } from '../hooks/useWeb3';

const ConsentManagement = ({ account }) => {
  const { signMessage } = useWeb3();
  const [consents, setConsents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    patientId: '',
    purpose: '',
  });

  // Fetch consents from API
  const fetchConsents = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const statusFilter = filterStatus === 'all' ? null : filterStatus;
      const response = await apiService.getConsents(null, statusFilter);
      // Backend returns { consents: [...] }
      setConsents(response.consents || []);
    } catch (err) {
      setError(err.message || 'Failed to fetch consents');
      setConsents([]);
    } finally {
      setLoading(false);
    }
  }, [filterStatus]);

  useEffect(() => {
    fetchConsents();
  }, [fetchConsents]);

  // Create consent with MetaMask signature
  const handleCreateConsent = async (e) => {
    e.preventDefault();
    
    if (!account) {
      alert('Please connect your wallet first');
      return;
    }

    if (!formData.patientId || !formData.purpose) {
      alert('Please fill in all required fields');
      return;
    }

    setSubmitting(true);
    try {
      // Create the consent message to sign
      const message = `I consent to: ${formData.purpose} for patient: ${formData.patientId}`;
      
      // Sign the message using MetaMask
      const signature = await signMessage(message);
      
      if (!signature) {
        throw new Error('Failed to sign message');
      }

      // Create the consent via API
      await apiService.createConsent({
        patientId: formData.patientId,
        purpose: formData.purpose,
        walletAddress: account,
        signature: signature
      });

      // Reset form and refresh consents
      setFormData({ patientId: '', purpose: '' });
      setShowCreateForm(false);
      await fetchConsents();
      
      alert('Consent created successfully!');
    } catch (err) {
      console.error('Failed to create consent:', err);
      alert('Failed to create consent: ' + (err.message || 'Unknown error'));
    } finally {
      setSubmitting(false);
    }
  };

  // Update consent status
  const handleUpdateStatus = async (consentId, newStatus) => {
    try {
      // Generate a mock transaction hash for the blockchain
      const mockTxHash = `0x${Array(64).fill(0).map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`;
      
      await apiService.updateConsent(consentId, {
        status: newStatus,
        blockchainTxHash: mockTxHash
      });
      
      // Refresh consents list
      await fetchConsents();
      alert(`Consent status updated to ${newStatus}`);
    } catch (err) {
      console.error('Failed to update consent:', err);
      alert('Failed to update consent: ' + (err.message || 'Unknown error'));
    }
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Format wallet address for display
  const formatWallet = (address) => {
    if (!address) return 'N/A';
    return `${address.slice(0, 10)}...${address.slice(-8)}`;
  };

  if (loading) {
    return (
      <div className="consent-management-container">
        <div className="loading">Loading consents...</div>
      </div>
    );
  }

  return (
    <div className="consent-management-container">
      <div className="consent-header">
        <h2>Consent Management</h2>
        <button
          className="create-btn"
          onClick={() => setShowCreateForm(!showCreateForm)}
          disabled={!account}
        >
          {showCreateForm ? 'Cancel' : 'Create New Consent'}
        </button>
      </div>

      {!account && (
        <div className="warning">
          Please connect your MetaMask wallet to manage consents
        </div>
      )}

      {showCreateForm && account && (
        <div className="create-consent-form">
          <h3>Create New Consent</h3>
          <form onSubmit={handleCreateConsent}>
            <div className="form-group">
              <label>Patient ID</label>
              <input
                type="text"
                value={formData.patientId}
                onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
                required
                placeholder="e.g., patient-001"
                disabled={submitting}
              />
            </div>
            <div className="form-group">
              <label>Purpose</label>
              <select
                value={formData.purpose}
                onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                required
                disabled={submitting}
              >
                <option value="">Select purpose...</option>
                <option value="Research Study Participation">Research Study Participation</option>
                <option value="Data Sharing with Research Institution">Data Sharing with Research Institution</option>
                <option value="Third-Party Analytics Access">Third-Party Analytics Access</option>
                <option value="Insurance Provider Access">Insurance Provider Access</option>
              </select>
            </div>
            <button type="submit" className="submit-btn" disabled={submitting}>
              {submitting ? 'Signing & Creating...' : 'Sign & Create Consent'}
            </button>
          </form>
        </div>
      )}

      <div className="consent-filters">
        <button
          className={filterStatus === 'all' ? 'active' : ''}
          onClick={() => setFilterStatus('all')}
        >
          All
        </button>
        <button
          className={filterStatus === 'active' ? 'active' : ''}
          onClick={() => setFilterStatus('active')}
        >
          Active
        </button>
        <button
          className={filterStatus === 'pending' ? 'active' : ''}
          onClick={() => setFilterStatus('pending')}
        >
          Pending
        </button>
      </div>

      {error && (
        <div className="error" style={{ marginBottom: '1rem' }}>
          Error: {error}
        </div>
      )}

      {/* Consents list */}
      <div className="consents-list">
        {consents.length === 0 ? (
          <div className="placeholder">
            <p>No consents found</p>
            {filterStatus !== 'all' && <p>Try changing the filter</p>}
          </div>
        ) : (
          consents.map((consent) => (
            <div key={consent.id} className="consent-card">
              <div className="consent-header-info">
                <div className="consent-purpose">{consent.purpose}</div>
                <span className={`consent-status ${consent.status}`}>
                  {consent.status}
                </span>
              </div>
              
              <div className="consent-details">
                <div className="consent-detail-item">
                  <strong>Patient ID:</strong>
                  <span>{consent.patientId}</span>
                </div>
                <div className="consent-detail-item">
                  <strong>Wallet:</strong>
                  <span className="consent-wallet">
                    {formatWallet(consent.walletAddress)}
                  </span>
                </div>
                <div className="consent-detail-item">
                  <strong>Created:</strong>
                  <span>{formatDate(consent.createdAt)}</span>
                </div>
                {consent.blockchainTxHash && (
                  <div className="consent-detail-item">
                    <strong>Tx Hash:</strong>
                    <span className="consent-tx-hash">
                      {consent.blockchainTxHash}
                    </span>
                  </div>
                )}
              </div>

              {/* Action buttons for pending consents */}
              {consent.status === 'pending' && account && (
                <div className="consent-actions">
                  <button
                    className="action-btn primary"
                    onClick={() => handleUpdateStatus(consent.id, 'active')}
                  >
                    Approve Consent
                  </button>
                  <button
                    className="action-btn"
                    onClick={() => handleUpdateStatus(consent.id, 'revoked')}
                  >
                    Revoke
                  </button>
                </div>
              )}

              {/* Action buttons for active consents */}
              {consent.status === 'active' && account && (
                <div className="consent-actions">
                  <button
                    className="action-btn"
                    onClick={() => handleUpdateStatus(consent.id, 'revoked')}
                  >
                    Revoke Consent
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ConsentManagement;
