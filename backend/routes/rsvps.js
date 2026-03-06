const express = require('express');
const router = express.Router();
const RSVP = require('../models/RSVP');
const authMiddleware = require('../middleware/auth');

// Get all RSVPs for an event
router.get('/:eventId', authMiddleware, async (req, res) => {
  try {
    const rsvps = await RSVP.find({ eventId: req.params.eventId })
      .populate('userId', 'name email');
    
    // Group by status
    const grouped = {
      attending: rsvps.filter(r => r.status === 'attending'),
      maybe: rsvps.filter(r => r.status === 'maybe'),
      not_attending: rsvps.filter(r => r.status === 'not_attending'),
      total: rsvps.length
    };
    
    res.json(grouped);
  } catch (error) {
    console.error('Get RSVPs error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create or update RSVP
router.post('/:eventId', authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;
    
    // Validate status
    if (!['attending', 'maybe', 'not_attending'].includes(status)) {
      return res.status(400).json({ error: 'Invalid RSVP status' });
    }
    
    // Check if RSVP already exists
    let rsvp = await RSVP.findOne({
      eventId: req.params.eventId,
      userId: req.userId
    });
    
    if (rsvp) {
      // Update existing RSVP
      rsvp.status = status;
      await rsvp.save();
      res.json({
        message: 'RSVP updated successfully',
        rsvp
      });
    } else {
      // Create new RSVP
      rsvp = await RSVP.create({
        eventId: req.params.eventId,
        userId: req.userId,
        status
      });
      res.status(201).json({
        message: 'RSVP created successfully',
        rsvp
      });
    }
  } catch (error) {
    console.error('Create/Update RSVP error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get user's RSVP for a specific event
router.get('/user/:eventId', authMiddleware, async (req, res) => {
  try {
    const rsvp = await RSVP.findOne({
      eventId: req.params.eventId,
      userId: req.userId
    });
    
    res.json(rsvp);
  } catch (error) {
    console.error('Get user RSVP error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;