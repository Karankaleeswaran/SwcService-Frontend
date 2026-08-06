import React from "react";
import "./Modal.css";

// type: "success" | "error"
function Modal({ show, type = "success", title, message, onClose }) {
  if (!show) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className={`modal-box ${type}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close-btn" onClick={onClose} aria-label="Close">
          ×
        </button>

        <div className="modal-icon">{type === "success" ? "✅" : "⚠️"}</div>

        {title && <h3 className="modal-title">{title}</h3>}

        <p className="modal-message">{message}</p>

        <button className="modal-ok-btn" onClick={onClose}>
          OK
        </button>
      </div>
    </div>
  );
}

export default Modal;
