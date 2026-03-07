import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import EventCard from '../components/EventCard';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    fetchEvents();
  }, [activeTab]);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      let response;
      if (activeTab === 'my-events') {
        response = await api.get('/api/events/my-events');
      } else if (activeTab === 'invited') {
        response = await api.get('/api/events/invited');
      } else {
        response = await api.get('/api/events?filter=future');
      }
      setEvents(response.data);
    } catch (error) {
      console.error('Failed to fetch events:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '2rem' 
      }}>
        <h1 style={{ color: '#1f2937' }}>Welcome, {user?.name}!</h1>
        <Link 
          to="/create-event"
          style={{
            backgroundColor: '#6366f1',
            color: 'white',
            padding: '0.75rem 1.5rem',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: 'bold'
          }}
        >
          + Create Event
        </Link>
      </div>

      {/* Tabs */}
      <div style={{ 
        display: 'flex', 
        gap: '1rem', 
        borderBottom: '2px solid #e5e7eb',
        marginBottom: '2rem' 
      }}>
        <button
          onClick={() => setActiveTab('all')}
          style={{
            padding: '1rem 1.5rem',
            border: 'none',
            backgroundColor: 'transparent',
            cursor: 'pointer',
            fontWeight: activeTab === 'all' ? 'bold' : 'normal',
            color: activeTab === 'all' ? '#6366f1' : '#6b7280',
            borderBottom: activeTab === 'all' ? '3px solid #6366f1' : 'none'
          }}
        >
          All Events
        </button>
        <button
          onClick={() => setActiveTab('my-events')}
          style={{
            padding: '1rem 1.5rem',
            border: 'none',
            backgroundColor: 'transparent',
            cursor: 'pointer',
            fontWeight: activeTab === 'my-events' ? 'bold' : 'normal',
            color: activeTab === 'my-events' ? '#6366f1' : '#6b7280',
            borderBottom: activeTab === 'my-events' ? '3px solid #6366f1' : 'none'
          }}
        >
          My Events
        </button>
        <button
          onClick={() => setActiveTab('invited')}
          style={{
            padding: '1rem 1.5rem',
            border: 'none',
            backgroundColor: 'transparent',
            cursor: 'pointer',
            fontWeight: activeTab === 'invited' ? 'bold' : 'normal',
            color: activeTab === 'invited' ? '#6366f1' : '#6b7280',
            borderBottom: activeTab === 'invited' ? '3px solid #6366f1' : 'none'
          }}
        >
          Invited Events
        </button>
      </div>

      {/* Events Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <h3>Loading events...</h3>
        </div>
      ) : events.length === 0 ? (
        <div style={{ 
          textAlign: 'center', 
          padding: '3rem',
          backgroundColor: '#f9fafb',
          borderRadius: '8px'
        }}>
          <h3 style={{ color: '#6b7280' }}>No events found</h3>
          <p style={{ color: '#9ca3af' }}>
            {activeTab === 'my-events' 
              ? 'Create your first event!' 
              : 'No events available at the moment'}
          </p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.5rem'
        }}>
          {events.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;