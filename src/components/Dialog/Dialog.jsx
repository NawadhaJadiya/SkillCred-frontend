import React from "react";
import "./Dialog.css";

export default function Dialog({ isOpen, onClose, title, message, type = "info" }) {
  if (!isOpen) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const getIcon = () => {
    switch (type) {
      case "success":
        return "✅";
      case "error":
        return "❌";
      case "warning":
        return "⚠️";
      default:
        return "ℹ️";
    }
  };

  const getTypeClass = () => {
    switch (type) {
      case "success":
        return "dialog-success";
      case "error":
        return "dialog-error";
      case "warning":
        return "dialog-warning";
      default:
        return "dialog-info";
    }
  };

  return (
    <div className="dialog-overlay" onClick={handleOverlayClick}>
      <div className={`dialog ${getTypeClass()}`}>
        <div className="dialog-header">
          <span className="dialog-icon">{getIcon()}</span>
          <h3 className="dialog-title">{title}</h3>
          <button className="dialog-close" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="dialog-body">
          <p className="dialog-message">{message}</p>
        </div>
        <div className="dialog-footer">
          <button className="btn-primary" onClick={onClose}>
            OK
          </button>
        </div>
      </div>
    </div>
  );
}
