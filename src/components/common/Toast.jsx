import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export function ToastContainer({ toasts, onDismiss }) {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="toast-container" role="status" aria-live="polite">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
}

function ToastItem({ toast, onDismiss }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(toast.id);
    }, toast.duration || 3500);

    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  const getIcon = () => {
    switch (toast.type) {
      case 'error':
        return <AlertCircle size={18} color="var(--accent-issue)" />;
      case 'info':
        return <Info size={18} color="var(--primary-text)" />;
      case 'success':
      default:
        return <CheckCircle2 size={18} color="var(--accent-success)" />;
    }
  };

  return (
    <div className="toast-item">
      {getIcon()}
      <span>{toast.message}</span>
      <button
        onClick={() => onDismiss(toast.id)}
        style={{ color: 'var(--text-tertiary)', padding: '2px', marginLeft: '4px' }}
        aria-label="Close notification"
      >
        <X size={14} />
      </button>
    </div>
  );
}
