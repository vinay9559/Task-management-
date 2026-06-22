import Modal from './Modal';

const ConfirmDialog = ({ isOpen, onClose, onConfirm, title, message, loading }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="" size="sm"
      footer={
        <>
          <button className="btn btn-secondary" onClick={onClose} disabled={loading}>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={loading}>
            {loading ? (
              <><div className="spinner spinner-sm" style={{ borderColor: 'rgba(255,255,255,0.3)', borderTopColor: 'white' }} /> Deleting...</>
            ) : '🗑 Delete'}
          </button>
        </>
      }
    >
      <div className="confirm-icon">🗑️</div>
      <h3 className="confirm-title">{title || 'Delete Task?'}</h3>
      <p className="confirm-text">
        {message || 'This action cannot be undone. The task will be permanently removed.'}
      </p>
    </Modal>
  );
};

export default ConfirmDialog;
