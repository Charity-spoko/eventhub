import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import RSVPButton from '../components/RSVPButton';
import WeatherWidget from '../components/WeatherWidget';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  
  const [event, setEvent] = useState(null);
  const [rsvps, setRsvps] = useState({ attending: [], maybe: [], not_attending: [] });
  const [userRsvp, setUserRsvp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    fetchEventDetails();
  }, [id]);

  const fetchEventDetails = async () => {
    try {
      const [eventRes, rsvpRes, userRsvpRes] = await Promise.all([
        api.get(`/api/events/${id}`),
        api.get(`/api/rsvps/${id}`),
        api.get(`/api/rsvps/user/${id}`).catch(() => ({ data: null }))
      ]);
      
      setEvent(eventRes.data);
      setRsvps(rsvpRes.data);
      setUserRsvp(userRsvpRes.data);
    } catch (error) {
      console.error('Failed to fetch event details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/api/events/${id}`);
      navigate('/dashboard');
    } catch (error) {
      alert('Failed to delete event');
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem' }}>
        <h2>Loading event...</h2>
      </div>
    );
  }

  if (!event) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem' }}>
        <h2>Event not found</h2>
        <Link to="/dashboard">Back to Dashboard</Link>
      </div>
    );
  }

  const isCreator = user && event.creatorId._id === user.id;
  const totalRsvps = rsvps.attending.length + rsvps.maybe.length + rsvps.not_attending.length;

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 2rem' }}>
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <Link to="/dashboard" style={{ color: '#6366f1', textDecoration: 'none' }}>
          ← Back to Dashboard
        </Link>
      </div>

      {/* Event Image */}
      {event.imageUrl && (
        <img 
          src={event.imageUrl} 
          alt={event.title}
          style={{
            width: '100%',
            height: '300px',
            objectFit: 'cover',
            borderRadius: '8px',
            marginBottom: '2rem'
          }}
        />
      )}

      {/* Event Title and Actions */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'start',
        marginBottom: '1rem'
      }}>
        <div>
          <h1 style={{ margin: '0 0 0.5rem 0', color: '#1f2937' }}>{event.title}</h1>
          <span style={{
            backgroundColor: '#dbeafe',
            color: '#1e40af',
            padding: '0.25rem 0.75rem',
            borderRadius: '12px',
            fontSize: '0.9rem'
          }}>
            {event.category}
          </span>
        </div>
        
        {isCreator && (
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <Link
              to={`/events/${id}/edit`}
              style={{
                backgroundColor: '#6366f1',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: '4px',
                textDecoration: 'none'
              }}
            >
              Edit
            </Link>
            <button
              onClick={() => setShowDeleteConfirm(true)}
              style={{
                backgroundColor: '#ef4444',
                color: 'white',
                padding: '0.5rem 1rem',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Delete
            </button>
          </div>
        )}
      </div>

      {/* Event Details */}
      <div style={{
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        marginBottom: '2rem'
      }}>
        <div style={{ marginBottom: '1rem' }}>
          <p style={{ fontSize: '1.1rem', margin: '0.5rem 0' }}>
            📅 <strong>{formatDate(event.date)}</strong>
          </p>
          <p style={{ fontSize: '1.1rem', margin: '0.5rem 0' }}>
            🕐 {event.startTime} - {event.endTime}
          </p>
          <p style={{ fontSize: '1.1rem', margin: '0.5rem 0' }}>
            📍 {event.location.address}, {event.location.city}
          </p>
          <p style={{ fontSize: '1rem', margin: '0.5rem 0', color: '#6b7280' }}>
            👤 Hosted by {event.creatorId.name}
          </p>
        </div>

        {event.description && (
          <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid #e5e7eb' }}>
            <h3 style={{ marginBottom: '0.5rem' }}>Description</h3>
            <p style={{ color: '#6b7280', lineHeight: '1.6' }}>{event.description}</p>
          </div>
        )}

        {/* Weather Widget */}
        <WeatherWidget city={event.location.city} date={event.date} />
      </div>

      {/* RSVP Section */}
      <div style={{
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        marginBottom: '2rem'
      }}>
        <h3 style={{ marginBottom: '1rem' }}>RSVP Status</h3>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(3, 1fr)', 
          gap: '1rem',
          marginBottom: '1.5rem'
        }}>
          <div style={{ textAlign: 'center', padding: '1rem', backgroundColor: '#f0fdf4', borderRadius: '8px' }}>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: '0', color: '#16a34a' }}>
              {rsvps.attending.length}
            </p>
            <p style={{ margin: '0.25rem 0 0 0', color: '#6b7280' }}>Attending</p>
          </div>
          <div style={{ textAlign: 'center', padding: '1rem', backgroundColor: '#fef3c7', borderRadius: '8px' }}>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: '0', color: '#d97706' }}>
              {rsvps.maybe.length}
            </p>
            <p style={{ margin: '0.25rem 0 0 0', color: '#6b7280' }}>Maybe</p>
          </div>
          <div style={{ textAlign: 'center', padding: '1rem', backgroundColor: '#fee2e2', borderRadius: '8px' }}>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: '0', color: '#dc2626' }}>
              {rsvps.not_attending.length}
            </p>
            <p style={{ margin: '0.25rem 0 0 0', color: '#6b7280' }}>Not Attending</p>
          </div>
        </div>

        <h4 style={{ marginBottom: '1rem' }}>Your RSVP</h4>
        <RSVPButton 
          eventId={id} 
          currentStatus={userRsvp?.status}
          onUpdate={fetchEventDetails}
        />
      </div>

      {/* Guest List (only for creator) */}
      {isCreator && totalRsvps > 0 && (
        <div style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '8px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ marginBottom: '1rem' }}>Guest List ({totalRsvps})</h3>
          
          {rsvps.attending.length > 0 && (
            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ color: '#16a34a', marginBottom: '0.5rem' }}>✅ Attending ({rsvps.attending.length})</h4>
              {rsvps.attending.map((rsvp) => (
                <p key={rsvp._id} style={{ margin: '0.25rem 0', color: '#6b7280' }}>
                  {rsvp.userId.name} ({rsvp.userId.email})
                </p>
              ))}
            </div>
          )}

          {rsvps.maybe.length > 0 && (
            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ color: '#d97706', marginBottom: '0.5rem' }}>❓ Maybe ({rsvps.maybe.length})</h4>
              {rsvps.maybe.map((rsvp) => (
                <p key={rsvp._id} style={{ margin: '0.25rem 0', color: '#6b7280' }}>
                  {rsvp.userId.name} ({rsvp.userId.email})
                </p>
              ))}
            </div>
          )}

          {rsvps.not_attending.length > 0 && (
            <div>
              <h4 style={{ color: '#dc2626', marginBottom: '0.5rem' }}>❌ Not Attending ({rsvps.not_attending.length})</h4>
              {rsvps.not_attending.map((rsvp) => (
                <p key={rsvp._id} style={{ margin: '0.25rem 0', color: '#6b7280' }}>
                  {rsvp.userId.name} ({rsvp.userId.email})
                </p>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '2rem',
            borderRadius: '8px',
            maxWidth: '400px',
            width: '90%'
          }}>
            <h3 style={{ marginBottom: '1rem' }}>Delete Event?</h3>
            <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>
              Are you sure you want to delete this event? This action cannot be undone and all RSVPs will be removed.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button
                onClick={handleDelete}
                style={{
                  flex: 1,
                  backgroundColor: '#ef4444',
                  color: 'white',
                  padding: '0.75rem',
                  border: 'none',
                  borderRadius: '4px',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}
              >
                Delete
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                style={{
                  flex: 1,
                  backgroundColor: '#e5e7eb',
                  color: '#374151',
                  padding: '0.75rem',
                  border: 'none',
                  borderRadius: '4px',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventDetails;