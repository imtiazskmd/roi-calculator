import React, { useState } from 'react';

function EmbedModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);

  // Generate embed code
  const embedUrl = `${window.location.origin}${window.location.pathname}?embed=true`;
  const embedCode = `<iframe 
  src="${embedUrl}" 
  width="100%" 
  height="800" 
  style="border: none; border-radius: 8px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);" 
  title="ROI Calculator"
  allow="clipboard-write">
</iframe>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(embedCode).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>📤 Embed Calculator</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          <p className="modal-description">
            Copy the code below to embed the ROI Calculator on your website:
          </p>

          <div className="embed-code-container">
            <pre className="embed-code">
              <code>{embedCode}</code>
            </pre>
            <button 
              className={`copy-button ${copied ? 'copied' : ''}`}
              onClick={handleCopy}
            >
              {copied ? '✓ Copied!' : '📋 Copy Code'}
            </button>
          </div>

          <div className="embed-preview">
            <h3>Preview:</h3>
            <p className="preview-text">The calculator will appear with a clean, responsive design on your website.</p>
            <div className="preview-box">
              <p style={{ textAlign: 'center', color: '#999', padding: '40px' }}>
                Calculator Preview
              </p>
            </div>
          </div>

          <div className="embed-info">
            <h4>Customization Tips:</h4>
            <ul>
              <li>Adjust <code>width</code> and <code>height</code> as needed</li>
              <li>Modify <code>border-radius</code> to change corner roundness</li>
              <li>The calculator inherits your website's theme</li>
              <li>Works with both light and dark backgrounds</li>
            </ul>
          </div>
        </div>

        <div className="modal-footer">
          <button className="modal-button secondary" onClick={onClose}>
            Close
          </button>
          <button 
            className={`modal-button primary ${copied ? 'copied' : ''}`}
            onClick={handleCopy}
          >
            {copied ? '✓ Copied to Clipboard!' : '📋 Copy Embed Code'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default EmbedModal;
