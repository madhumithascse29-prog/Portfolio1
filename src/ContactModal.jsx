import React, { useState } from "react";

export default function ContactModal({ isOpen, onClose }) {
  const [fullName, setFullName] = useState("");
  const [emailAddr, setEmailAddr] = useState("");
  const [msgContent, setMsgContent] = useState("");

  const handleContact = (e) => {
    e.preventDefault();
    if (fullName && emailAddr && msgContent) {
      const subject = `Portfolio Inquiry from ${fullName}`;
      const body = `Name: ${fullName}\nEmail: ${emailAddr}\n\nMessage:\n${msgContent}`;
      window.location.href = `mailto:madhumitha.s.cse29@prince.drkvasudeven.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      onClose();
      setFullName("");
      setEmailAddr("");
      setMsgContent("");
    }
  };

  return (
    <div className={`modal${isOpen ? " active" : ""}`} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-glass">
        <h3 style={{ marginBottom: "1rem" }}>✨ Drop a Note</h3>
        <form onSubmit={handleContact}>
          <div className="form-group">
            <input type="text" placeholder="Your name" required value={fullName} onChange={(e) => setFullName(e.target.value)} />
          </div>
          <div className="form-group">
            <input type="email" placeholder="Email address" required value={emailAddr} onChange={(e) => setEmailAddr(e.target.value)} />
          </div>
          <div className="form-group">
            <textarea rows={4} placeholder="Tell me about your vision..." required value={msgContent} onChange={(e) => setMsgContent(e.target.value)} />
          </div>
          <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
            <button type="submit" style={{ flex: 1, background: "var(--gradient-primary)", border: "none", padding: "0.8rem", borderRadius: "2rem", color: "white", fontWeight: "bold", cursor: "pointer" }}>
              Send ✨
            </button>
            <button type="button" onClick={onClose} style={{ flex: 1, background: "none", border: "1px solid var(--border)", borderRadius: "2rem", cursor: "pointer" }}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}