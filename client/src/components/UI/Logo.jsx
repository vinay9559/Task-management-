import React from 'react';

const Logo = ({ size = 'md', showSubtitle = false }) => {
  const isNavbar = size === 'sm';
  const iconSize = isNavbar ? 36 : 48;
  const fontSize = isNavbar ? '1.25rem' : '2rem';
  
  return (
    <div className={`logo-container logo-${size}`} style={{ display: 'flex', flexDirection: 'column', alignItems: isNavbar ? 'flex-start' : 'center', gap: '4px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: isNavbar ? '10px' : '14px' }}>
        {/* Logo Image from upload */}
        <img
          src="/logo.png"
          alt="Flowly Logo"
          width={iconSize}
          height={iconSize}
          style={{
            borderRadius: '22%',
            objectFit: 'contain'
          }}
        />

        {/* Brand Text */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span
            className="auth-logo-text"
            style={{
              fontSize: fontSize,
              fontWeight: '800',
              fontFamily: 'Inter, sans-serif',
              letterSpacing: '0.5px',
              backgroundImage: 'var(--logo-gradient, linear-gradient(135deg, var(--text-primary) 0%, var(--color-primary) 100%))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textTransform: 'uppercase'
            }}
          >
            Flowly
          </span>
          {isNavbar && (
            <span style={{ fontSize: '0.65rem', color: 'var(--logo-subtitle-color, var(--text-muted))', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '-4px', fontWeight: '600' }}>
              Task Flow Manager
            </span>
          )}
        </div>
      </div>

      {showSubtitle && (
        <span
          className="logo-subtitle"
          style={{
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '2px',
            fontWeight: '600',
            marginTop: '4px'
          }}
        >
          Task Flow Manager
        </span>
      )}
    </div>
  );
};

export default Logo;
