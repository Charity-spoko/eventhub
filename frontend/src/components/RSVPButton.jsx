import React, { useState } from 'react';
import api from '../services/api';

const RSVPButton = ({ eventId, currentStatus, onUpdate }) => {
  const [status, setStatus] = useState(currentStatus || null);
  const [loading, setLoading] = useState(false);

  const handleRSVP = async (newStatus) => {
    setLoading(true);
    try {
      await api.post(`/api/rsvps/${eventId}`, { status: newStatus });
      setStatus(newStatus);
      if (onUpdate) onUpdate();
      alert('RSVP updated successfully!');
    } catch (error) {
      alert('Failed to update RSVP');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
      <button
        style={{
          flex: 1,
          padding: '0.75rem',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          backgroundColor: status === 'attending' ? '#10b981' : '#e5e7eb',
          color: status === 'attending' ? 'white' : '#374151',
          fontWeight: status === 'attending' ? 'bold' : 'normal'
        }}
        onClick={() => handleRSVP('attending')}
        disabled={loading}
      >
        ✅ Attending
      </button>
      <button
        style={{
          flex: 1,
          padding: '0.75rem',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          backgroundColor: status === 'maybe' ? '#f59e0b' : '#e5e7eb',
          color: status === 'maybe' ? 'white' : '#374151',
          fontWeight: status === 'maybe' ? 'bold' : 'normal'
        }}
        onClick={() => handleRSVP('maybe')}
        disabled={loading}
      >
        ❓ Maybe
      </button>
      <button
        style={{
          flex: 1,
          padding: '0.75rem',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          backgroundColor: status === 'not_attending' ? '#ef4444' : '#e5e7eb',
          color: status === 'not_attending' ? 'white' : '#374151',
          fontWeight: status === 'not_attending' ? 'bold' : 'normal'
        }}
        onClick={() => handleRSVP('not_attending')}
        disabled={loading}
      >
        ❌ Not Attending
      </button>
    </div>
  );
};

export default RSVPButton;