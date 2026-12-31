import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowRight, FiShield, FiBriefcase, FiUser } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

const DEMO_GROUPS = [
  {
    roleLabel: 'Super Admin',
    icon: FiShield,
    badgeColor: '#171717',
    badgeBg: '#F4F4F5',
    accounts: [
      { name: 'Rajesh Kulkarni', meta: 'Platform Oversight', email: 'superadmin@civicconnect.org' },
      { name: 'Ananya Deshmukh', meta: 'Platform Oversight', email: 'ananya.admin@civicconnect.org' }
    ]
  },
  {
    roleLabel: 'Department Admins',
    icon: FiBriefcase,
    badgeColor: 'var(--primary)',
    badgeBg: 'var(--primary-light)',
    accounts: [
      { name: 'Arjun Mehta', meta: 'Roads & Infrastructure', email: 'roads.admin@civicconnect.org' },
      { name: 'Kavita Nair', meta: 'Water Supply', email: 'water.admin@civicconnect.org' },
      { name: 'Vikram Reddy', meta: 'Electricity', email: 'electricity.admin@civicconnect.org' },
      { name: 'Sunita Verma', meta: 'Sanitation & Waste', email: 'sanitation.admin@civicconnect.org' },
      { name: 'Suresh Iyer', meta: 'Public Safety', email: 'safety.admin@civicconnect.org' },
      { name: 'Meera Joshi', meta: 'Street Lighting', email: 'lighting.admin@civicconnect.org' },
      { name: 'Rohan Joshi', meta: 'Drainage', email: 'drainage.admin@civicconnect.org' },
      { name: 'Deepak Rao', meta: 'Other Issues', email: 'other.admin@civicconnect.org' }
    ]
  },
  {
    roleLabel: 'Citizens',
    icon: FiUser,
    badgeColor: 'var(--info-text)',
    badgeBg: 'var(--info-bg)',
    accounts: [
      { name: 'Priya Sharma', meta: 'Bengaluru Resident', email: 'priya.sharma@gmail.com' },
      { name: 'Karthik Subramanian', meta: 'Bengaluru Resident', email: 'karthik.s@gmail.com' },
      { name: 'Sneha Patel', meta: 'Bengaluru Resident', email: 'sneha.patel@gmail.com' },
      { name: 'Rahul Gupta', meta: 'Bengaluru Resident', email: 'rahul.gupta@gmail.com' }
    ]
  }
];

const DEMO_PASSWORD = 'Password123!';

export default function LoginPage() {
  const { login } = useAuth();
  const { success, error } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await login(email, password);
      success('Logged in successfully!');
      navigate('/dashboard');
    } catch (err) {
      error(err.response?.data?.message || err.message || 'Login failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleQuickLogin = async (account) => {
    setEmail(account.email);
    setPassword(DEMO_PASSWORD);
    setSubmitting(true);
    try {
      await login(account.email, DEMO_PASSWORD);
      success(`Signed in as ${account.name} (${account.meta})`);
      navigate('/dashboard');
    } catch (err) {
      error(err.response?.data?.message || err.message || 'Demo login failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 6 }}>Welcome back</h2>
      <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: 20 }}>
        Sign in to access your civic dashboard and reports.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Email address</label>
          <input
            type="email"
            className="form-input"
            required
            placeholder="you@domain.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-input"
            required
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          style={{ width: '100%', marginTop: 8 }}
          disabled={submitting}
        >
          {submitting ? 'Authenticating...' : 'Sign In'}
          <FiArrowRight size={14} />
        </button>
      </form>

      {/* Role-Based Quick Demo Sign-In */}
      <div style={{ marginTop: 24, paddingTop: 18, borderTop: '1px solid var(--border)' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 12
          }}
        >
          <span
            style={{
              fontSize: '11.5px',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: 'var(--text-tertiary)',
              fontWeight: 600
            }}
          >
            Quick Demo Sign-In (By Role)
          </span>
          <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>
            Password: <code style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Password123!</code>
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {DEMO_GROUPS.map((group) => {
            const Icon = group.icon;
            return (
              <div key={group.roleLabel}>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: '11px',
                    fontWeight: 600,
                    color: group.badgeColor,
                    background: group.badgeBg,
                    padding: '2px 8px',
                    borderRadius: '999px',
                    marginBottom: 8
                  }}
                >
                  <Icon size={11} />
                  <span>{group.roleLabel}</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 7 }}>
                  {group.accounts.map((acc) => (
                    <button
                      key={acc.email}
                      type="button"
                      disabled={submitting}
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleQuickLogin(acc)}
                      style={{
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        justifyContent: 'center',
                        padding: '7px 10px',
                        gap: 1,
                        textAlign: 'left',
                        lineHeight: 1.25
                      }}
                      title={`Sign in as ${acc.name} (${acc.email})`}
                    >
                      <span
                        style={{
                          fontSize: '12px',
                          fontWeight: 600,
                          color: 'var(--text-main)',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          maxWidth: '100%'
                        }}
                      >
                        {acc.name}
                      </span>
                      <span
                        style={{
                          fontSize: '10.5px',
                          fontWeight: 400,
                          color: 'var(--text-secondary)',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          maxWidth: '100%'
                        }}
                      >
                        {acc.meta}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ marginTop: 20, textAlign: 'center', fontSize: '13px', color: 'var(--text-secondary)' }}>
        Don't have an account?{' '}
        <Link to="/signup" style={{ color: 'var(--primary)', fontWeight: 600 }}>
          Create an account
        </Link>
      </div>
    </div>
  );
}
