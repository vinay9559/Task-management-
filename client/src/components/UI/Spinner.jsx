const Spinner = ({ size = 'default', className = '' }) => (
  <div className={`spinner-overlay ${className}`}>
    <div className={`spinner ${size === 'sm' ? 'spinner-sm' : ''}`} />
  </div>
);

export default Spinner;
