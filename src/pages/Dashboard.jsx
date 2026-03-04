import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchApplications } from '../store/slices/applicationSlice';
import { logoutUser } from '../store/slices/authSlice';
import { APPLICATION_STATUS } from '../utils/constants';

function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { list: applications, loading } = useSelector((state) => state.applications);

  useEffect(() => {
    dispatch(fetchApplications());
  }, [dispatch]);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate('/login');
  };

  const getStatusCount = (status) => {
    return applications.filter(app => app.status === status).length;
  };

  const getMyApplications = () => {
    if (user.role === 'RM') {
      return applications.filter(app => app.ownerId === user.id);
    }
    return applications;
  };

  const myApplications = getMyApplications();

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Loan Origination System</h1>
          <p style={styles.subtitle}>Welcome, {user.name} ({user.role})</p>
        </div>
        <button onClick={handleLogout} style={styles.logoutButton}>
          Logout
        </button>
      </div>

      {/* Stats Cards */}
      <div style={styles.statsGrid}>
        <div style={{...styles.statCard, ...styles.statCardBlue}}>
          <div style={styles.statNumber}>{myApplications.length}</div>
          <div style={styles.statLabel}>Total Applications</div>
        </div>
        
        <div style={{...styles.statCard, ...styles.statCardYellow}}>
          <div style={styles.statNumber}>{getStatusCount(APPLICATION_STATUS.DRAFT)}</div>
          <div style={styles.statLabel}>Draft</div>
        </div>
        
        <div style={{...styles.statCard, ...styles.statCardOrange}}>
          <div style={styles.statNumber}>{getStatusCount(APPLICATION_STATUS.IN_REVIEW)}</div>
          <div style={styles.statLabel}>In Review</div>
        </div>
        
        <div style={{...styles.statCard, ...styles.statCardGreen}}>
          <div style={styles.statNumber}>{getStatusCount(APPLICATION_STATUS.APPROVED)}</div>
          <div style={styles.statLabel}>Approved</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Quick Actions</h2>
        <div style={styles.actionsGrid}>
          {user.role === 'RM' && (
            <button style={styles.actionButton} onClick={() => alert('Create Application - Coming Soon!')}>
              <span style={styles.actionIcon}>➕</span>
              <span>Create New Application</span>
            </button>
          )}
          
          <button style={styles.actionButton} onClick={() => alert('View Applications - Coming Soon!')}>
            <span style={styles.actionIcon}>📋</span>
            <span>View All Applications</span>
          </button>
          
          {(user.role === 'Credit_Analyst' || user.role === 'Approver') && (
            <button style={styles.actionButton} onClick={() => alert('Pending Reviews - Coming Soon!')}>
              <span style={styles.actionIcon}>⏳</span>
              <span>Pending Reviews</span>
            </button>
          )}
          
          {user.role === 'Admin' && (
            <button style={styles.actionButton} onClick={() => alert('Admin Panel - Coming Soon!')}>
              <span style={styles.actionIcon}>⚙️</span>
              <span>Admin Settings</span>
            </button>
          )}
        </div>
      </div>

      {/* Recent Applications */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Recent Applications</h2>
        {loading ? (
          <div style={styles.loading}>Loading applications...</div>
        ) : myApplications.length === 0 ? (
          <div style={styles.empty}>
            <p>No applications found.</p>
            {user.role === 'RM' && (
              <p style={styles.emptyHint}>Click "Create New Application" to get started!</p>
            )}
          </div>
        ) : (
          <div style={styles.table}>
            <table style={styles.tableElement}>
              <thead>
                <tr style={styles.tableHeader}>
                  <th style={styles.th}>Application ID</th>
                  <th style={styles.th}>Applicant Name</th>
                  <th style={styles.th}>Loan Amount</th>
                  <th style={styles.th}>Status</th>
                  <th style={styles.th}>Created Date</th>
                  <th style={styles.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {myApplications.slice(0, 10).map((app) => (
                  <tr key={app.id} style={styles.tableRow}>
                    <td style={styles.td}>{app.id}</td>
                    <td style={styles.td}>{app.applicantName || 'N/A'}</td>
                    <td style={styles.td}>
                      {new Intl.NumberFormat('id-ID', {
                        style: 'currency',
                        currency: 'IDR',
                        minimumFractionDigits: 0
                      }).format(app.loanAmount || 0)}
                    </td>
                    <td style={styles.td}>
                      <span style={{
                        ...styles.statusBadge,
                        ...getStatusStyle(app.status)
                      }}>
                        {app.status}
                      </span>
                    </td>
                    <td style={styles.td}>
                      {new Date(app.createdAt).toLocaleDateString('id-ID')}
                    </td>
                    <td style={styles.td}>
                      <button 
                        style={styles.viewButton}
                        onClick={() => alert(`View Application ${app.id} - Coming Soon!`)}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* System Info */}
      <div style={styles.footer}>
        <p style={styles.footerText}>
          Loan Origination System v0.1.0 | Demo Mode - No Backend API
        </p>
      </div>
    </div>
  );
}

const getStatusStyle = (status) => {
  const styles = {
    [APPLICATION_STATUS.DRAFT]: { background: '#e3f2fd', color: '#1976d2' },
    [APPLICATION_STATUS.SUBMITTED]: { background: '#fff3e0', color: '#f57c00' },
    [APPLICATION_STATUS.IN_REVIEW]: { background: '#fce4ec', color: '#c2185b' },
    [APPLICATION_STATUS.APPROVED]: { background: '#e8f5e9', color: '#388e3c' },
    [APPLICATION_STATUS.REJECTED]: { background: '#ffebee', color: '#d32f2f' },
    [APPLICATION_STATUS.COMPLETED]: { background: '#f3e5f5', color: '#7b1fa2' },
  };
  return styles[status] || {};
};

const styles = {
  container: {
    minHeight: '100vh',
    background: '#f5f5f5',
    padding: '20px',
  },
  header: {
    background: 'white',
    padding: '20px 30px',
    borderRadius: '10px',
    marginBottom: '20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  title: {
    margin: '0',
    fontSize: '24px',
    color: '#333',
  },
  subtitle: {
    margin: '5px 0 0 0',
    fontSize: '14px',
    color: '#666',
  },
  logoutButton: {
    padding: '10px 20px',
    background: '#f44336',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginBottom: '30px',
  },
  statCard: {
    background: 'white',
    padding: '25px',
    borderRadius: '10px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    textAlign: 'center',
  },
  statCardBlue: {
    borderTop: '4px solid #2196f3',
  },
  statCardYellow: {
    borderTop: '4px solid #ffc107',
  },
  statCardOrange: {
    borderTop: '4px solid #ff9800',
  },
  statCardGreen: {
    borderTop: '4px solid #4caf50',
  },
  statNumber: {
    fontSize: '36px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '10px',
  },
  statLabel: {
    fontSize: '14px',
    color: '#666',
    textTransform: 'uppercase',
  },
  section: {
    background: 'white',
    padding: '25px',
    borderRadius: '10px',
    marginBottom: '20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  sectionTitle: {
    margin: '0 0 20px 0',
    fontSize: '18px',
    color: '#333',
    fontWeight: '600',
  },
  actionsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '15px',
  },
  actionButton: {
    padding: '20px',
    background: '#f5f5f5',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10px',
    transition: 'all 0.3s',
  },
  actionIcon: {
    fontSize: '32px',
  },
  loading: {
    textAlign: 'center',
    padding: '40px',
    color: '#666',
  },
  empty: {
    textAlign: 'center',
    padding: '40px',
    color: '#666',
  },
  emptyHint: {
    marginTop: '10px',
    fontSize: '14px',
    color: '#999',
  },
  table: {
    overflowX: 'auto',
  },
  tableElement: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  tableHeader: {
    background: '#f5f5f5',
  },
  th: {
    padding: '12px',
    textAlign: 'left',
    fontSize: '14px',
    fontWeight: '600',
    color: '#333',
    borderBottom: '2px solid #e0e0e0',
  },
  tableRow: {
    borderBottom: '1px solid #f0f0f0',
  },
  td: {
    padding: '12px',
    fontSize: '14px',
    color: '#666',
  },
  statusBadge: {
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '600',
    display: 'inline-block',
  },
  viewButton: {
    padding: '6px 16px',
    background: '#2196f3',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: '600',
  },
  footer: {
    textAlign: 'center',
    padding: '20px',
    color: '#999',
  },
  footerText: {
    margin: 0,
    fontSize: '12px',
  },
};

export default Dashboard;

// Made with Bob
