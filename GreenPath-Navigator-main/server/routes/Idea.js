import express from 'express';
import Idea from '../models/Idea.js';
import User from '../models/User.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Submit a new idea
router.post('/submit', authenticateToken, async (req, res) => {
  const { title, description } = req.body;
  const userId = req.userId;
  try {
    const newIdea = new Idea({ title, description, submittedBy: userId });
    await newIdea.save();
    res.status(201).json(newIdea);
  } catch (error) {
    res.status(400).json({ message: 'Failed to submit idea', error });
  }
});

// Get all approved ideas
router.get('/', async (req, res) => {
  try {
    const approvedIdeas = await Idea.find({ approved: true }).populate('submittedBy', 'name email');
    res.json(approvedIdeas);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch ideas', error });
  }
});

// Get all ideas (both approved and pending) - for admin use
router.get('/all', async (req, res) => {
  try {
    const allIdeas = await Idea.find().populate('submittedBy', 'name email');
    res.json(allIdeas);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch all ideas', error });
  }
});

// Vote on an idea
router.post('/vote/:id', authenticateToken, async (req, res) => {
  const { id } = req.params;
  const userId = req.userId;

  try {
    const idea = await Idea.findById(id);
    if (idea.votes.includes(userId)) {
      return res.status(400).json({ message: 'User already voted' });
    }

    idea.votes.push(userId);
    await idea.save();
    res.status(200).json(idea);
  } catch (error) {
    res.status(500).json({ message: 'Failed to vote on idea', error });
  }
});

// Admin approval for ideas
router.patch('/approve/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const idea = await Idea.findById(id);
    if (!idea) {
      return res.status(404).json({ message: 'Idea not found' });
    }

    idea.approved = true;
    await idea.save();
    res.status(200).json(idea);
  } catch (error) {
    res.status(500).json({ message: 'Failed to approve idea', error });
  }
});

export default router;
