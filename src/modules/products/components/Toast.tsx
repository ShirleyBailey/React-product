import React, { useEffect } from 'react';

interface ToastProps {
  message: string;
  durationMs?: number;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, durationMs = 3000, onClose }) => {
  useEffect(() => {
    const timeoutId = window.setTimeout(onClose, durationMs);
    return () => window.clearTimeout(timeoutId);
  }, [durationMs, onClose]);

  return (
    <div className="toast">
      <span>{message}</span>
    </div>
  );
};

