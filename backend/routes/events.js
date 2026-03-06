const express = require('express');
const router = express.Router();
const Event = require('../models/Events');
const RSVP = require('../models/RSVP');
const authMiddleware = require('../middleware/auth');

// Get all events (with optional filters)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { filter, sort } = req.query;
    let query = {};
    
    // Apply filters
    if (filter === 'future') {
      query.date = { $gte: new Date() };
    } else if (filter === 'past') {
      query.date = { $lt: new Date() };
    }
    
    const events = await Event.find(query)
      .populate('creatorId', 'name email')
      .sort({ date: sort === 'desc' ? -1 : 1 });
    
    res.json(events);
  } catch (error) {
    console.error('Get events error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get events created by user
router.get('/my-events', authMiddleware, async (req, res) => {
  try {
    const events = await Event.find({ creatorId: req.userId })
      .sort({ date: 1 });
    res.json(events);
  } catch (error) {
    console.error('Get my events error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get events user is invited to (has RSVP)
router.get('/invited', authMiddleware, async (req, res) => {
  try {
    const rsvps = await RSVP.find({ userId: req.userId });
    const eventIds = rsvps.map(rsvp => rsvp.eventId);
    
    const events = await Event.find({ _id: { $in: eventIds } })
      .populate('creatorId', 'name email')
      .sort({ date: 1 });
    
    res.json(events);
  } catch (error) {
    console.error('Get invited events error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get single event
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate('creatorId', 'name email');
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    res.json(event);
  } catch (error) {
    console.error('Get event error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create event
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, description, date, startTime, endTime, location, category, imageUrl, maxGuests } = req.body;
    
    // Validate required fields
    if (!title || !date || !startTime || !endTime || !location?.address || !location?.city) {
      return res.status(400).json({ error: 'Required fields missing' });
    }
    
    // Check if date is in the future
    if (new Date(date) < new Date()) {
      return res.status(400).json({ error: 'Event date must be in the future' });
    }
    
    const event = await Event.create({
      title,
      description,
      date,
      startTime,
      endTime,
      location,
      category,
      imageUrl,
      maxGuests,
      creatorId: req.userId
    });
    
    res.status(201).json({
      message: 'Event created successfully',
      event
    });
  } catch (error) {
    console.error('Create event error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update event
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    // Check if user is the creator
    if (event.creatorId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized to update this event' });
    }
    
    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    res.json({
      message: 'Event updated successfully',
      event: updatedEvent
    });
  } catch (error) {
    console.error('Update event error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete event
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    
    // Check if user is the creator
    if (event.creatorId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized to delete this event' });
    }
    
    await Event.findByIdAndDelete(req.params.id);
    
    // Delete all RSVPs for this event
    await RSVP.deleteMany({ eventId: req.params.id });
    
    res.json({ message: 'Event deleted successfully' });
  } catch (error) {
    console.error('Delete event error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;