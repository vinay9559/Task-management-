import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getInitials } from '../../utils/helpers';
import { format } from 'date-fns';

const Profile = () => {
  const { user, updateProfile, loading } = useAuth();
  const [infoForm, setInfoForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });
  const [passForm, setPassForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: '',
  });
  const [infoErrors, setInfoErrors] = useState({});
  const [passErrors, setPassErrors] = useState({});

  const handleInfoChange = (e) => {
    setInfoForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    if (infoErrors[e.target.name]) setInfoErrors((p) => ({ ...p, [e.target.name]: '' }));
  };

  const handlePassChange = (e) => {
    setPassForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    if (passErrors[e.target.name]) setPassErrors((p) => ({ ...p, [e.target.name]: '' }));
  };

  const validateInfo = () => {
    const errs = {};
    if (!infoForm.name.trim()) errs.name = 'Name is required';
    if (!infoForm.email) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(infoForm.email)) errs.email = 'Enter a valid email';
    setInfoErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validatePass = () => {
    const errs = {};
    if (!passForm.currentPassword) errs.currentPassword = 'Current password required';
    if (!passForm.newPassword) errs.newPassword = 'New password required';
    else if (passForm.newPassword.length < 6) errs.newPassword = 'At least 6 characters';
    if (passForm.newPassword !== passForm.confirmNewPassword)
      errs.confirmNewPassword = 'Passwords do not match';
    setPassErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleInfoSubmit = async (e) => {
    e.preventDefault();
    if (!validateInfo()) return;
    await updateProfile({ name: infoForm.name, email: infoForm.email });
  };

  const handlePassSubmit = async (e) => {
    e.preventDefault();
    if (!validatePass()) return;
    const result = await updateProfile({
      currentPassword: passForm.currentPassword,
      newPassword: passForm.newPassword,
    });
    if (result?.success) {
      setPassForm({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">My <span>Profile</span></h1>
        <p className="page-subtitle">Manage your account information and password</p>
      </div>

      <div className="profile-page">
        {/* Profile Card */}
        <div className="profile-card">
          <div className="profile-banner" />
          <div className="profile-info">
            <div className="profile-avatar">{getInitials(user?.name)}</div>
            <div className="profile-details">
              <div className="profile-name">{user?.name}</div>
              <div className="profile-email">{user?.email}</div>
              {user?.createdAt && (
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)', marginTop: 2 }}>
                  Member since {format(new Date(user.createdAt), 'MMMM yyyy')}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Update Info */}
        <div className="profile-form-section">
          <h2 className="section-title">👤 Personal Information</h2>
          <form onSubmit={handleInfoSubmit} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="profile-name">Full Name</label>
              <input
                id="profile-name"
                type="text"
                name="name"
                className={`form-input ${infoErrors.name ? 'error' : ''}`}
                value={infoForm.name}
                onChange={handleInfoChange}
              />
              {infoErrors.name && <p className="form-error">{infoErrors.name}</p>}
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="profile-email">Email</label>
              <input
                id="profile-email"
                type="email"
                name="email"
                className={`form-input ${infoErrors.email ? 'error' : ''}`}
                value={infoForm.email}
                onChange={handleInfoChange}
              />
              {infoErrors.email && <p className="form-error">{infoErrors.email}</p>}
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading} id="save-profile-btn">
              {loading ? 'Saving...' : '💾 Save Changes'}
            </button>
          </form>
        </div>

        {/* Change Password */}
        <div className="profile-form-section" style={{ marginTop: 'var(--spacing-lg)' }}>
          <h2 className="section-title">🔒 Change Password</h2>
          <form onSubmit={handlePassSubmit} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="current-password">Current Password</label>
              <input
                id="current-password"
                type="password"
                name="currentPassword"
                className={`form-input ${passErrors.currentPassword ? 'error' : ''}`}
                value={passForm.currentPassword}
                onChange={handlePassChange}
                placeholder="Enter current password"
              />
              {passErrors.currentPassword && <p className="form-error">{passErrors.currentPassword}</p>}
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="new-password">New Password</label>
                <input
                  id="new-password"
                  type="password"
                  name="newPassword"
                  className={`form-input ${passErrors.newPassword ? 'error' : ''}`}
                  value={passForm.newPassword}
                  onChange={handlePassChange}
                  placeholder="Min. 6 characters"
                />
                {passErrors.newPassword && <p className="form-error">{passErrors.newPassword}</p>}
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="confirm-new-password">Confirm New Password</label>
                <input
                  id="confirm-new-password"
                  type="password"
                  name="confirmNewPassword"
                  className={`form-input ${passErrors.confirmNewPassword ? 'error' : ''}`}
                  value={passForm.confirmNewPassword}
                  onChange={handlePassChange}
                  placeholder="Repeat new password"
                />
                {passErrors.confirmNewPassword && <p className="form-error">{passErrors.confirmNewPassword}</p>}
              </div>
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading} id="change-password-btn">
              {loading ? 'Updating...' : '🔑 Update Password'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
