import React, { useState, useEffect, useCallback } from 'react';
import './TransactionHistory.css';
import { apiService } from '../services/apiService';

const TransactionHistory = ({ account }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterByWallet, setFilterByWallet] = useState(false);

  // Fetch transactions from API
  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const walletAddress = filterByWallet && account ? account : null;
      const response = await apiService.getTransactions(walletAddress, 20);
      // Backend returns { transactions: [...] }
      setTransactions(response.transactions || []);
    } catch (err) {
      setError(err.message || 'Failed to fetch transactions');
      setTransactions([]);
    } finally {
      setLoading(false);
    }
  }, [account, filterByWallet]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  // Format wallet address for display
  const formatAddress = (address) => {
    if (!address) return 'N/A';
    return `${address.slice(0, 8)}...${address.slice(-6)}`;
  };

  // Format date for display
  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Format transaction type for display
  const formatType = (type) => {
    if (!type) return 'Unknown';
    return type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  if (loading) {
    return (
      <div className="transaction-history-container">
        <div className="loading">Loading transactions...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="transaction-history-container">
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="transaction-history-container">
      <div className="transaction-header">
        <h2>Transaction History</h2>
        {account && (
          <div className="wallet-filter">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={filterByWallet}
                onChange={(e) => setFilterByWallet(e.target.checked)}
                style={{ cursor: 'pointer' }}
              />
              Filter by my wallet: {formatAddress(account)}
            </label>
          </div>
        )}
      </div>

      {/* Transactions list */}
      <div className="transactions-list">
        {transactions.length === 0 ? (
          <div className="placeholder">
            <p>No transactions found</p>
            {filterByWallet && <p>Try unchecking the wallet filter</p>}
          </div>
        ) : (
          transactions.map((tx) => (
            <div key={tx.id} className="transaction-card">
              <div className="transaction-header-info">
                <span className={`transaction-type ${tx.type}`}>
                  {formatType(tx.type)}
                </span>
                <span className={`transaction-status ${tx.status}`}>
                  {tx.status === 'confirmed' ? '✓ ' : '⏳ '}
                  {tx.status}
                </span>
              </div>

              <div className="transaction-details">
                <div className="transaction-detail-item">
                  <span className="transaction-detail-label">From</span>
                  <span className="transaction-detail-value address">
                    {formatAddress(tx.from)}
                  </span>
                </div>
                <div className="transaction-detail-item">
                  <span className="transaction-detail-label">To</span>
                  <span className="transaction-detail-value address">
                    {formatAddress(tx.to)}
                  </span>
                </div>
                <div className="transaction-detail-item">
                  <span className="transaction-detail-label">Amount</span>
                  <span className="transaction-amount">
                    {tx.amount} {tx.currency}
                  </span>
                </div>
                <div className="transaction-detail-item">
                  <span className="transaction-detail-label">Block</span>
                  <span className="transaction-detail-value">
                    #{tx.blockNumber?.toLocaleString() || 'Pending'}
                  </span>
                </div>
              </div>

              <div className="transaction-details" style={{ marginTop: '1rem' }}>
                <div className="transaction-detail-item">
                  <span className="transaction-detail-label">Timestamp</span>
                  <span className="transaction-timestamp">
                    {formatDate(tx.timestamp)}
                  </span>
                </div>
                <div className="transaction-detail-item">
                  <span className="transaction-detail-label">Gas Used</span>
                  <span className="transaction-detail-value">
                    {tx.gasUsed?.toLocaleString() || 'N/A'}
                  </span>
                </div>
              </div>

              {tx.blockchainTxHash && (
                <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #e0e0e0' }}>
                  <div className="transaction-detail-item">
                    <span className="transaction-detail-label">Transaction Hash</span>
                    <span className="transaction-detail-value hash">
                      {tx.blockchainTxHash}
                    </span>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TransactionHistory;
