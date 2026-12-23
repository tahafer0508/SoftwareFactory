const express = require('express');
const router = express.Router();
const leaveService = require('../services/leaveService');

// Simple authentication middleware based on Authorization header and demo tokens
const authenticate = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    return res.status(401).json({ message: 'Unauthorized: missing Authorization header' });
  }

  const [scheme, token] = authHeader.split(' ');
  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Unauthorized: invalid Authorization format' });
  }

  // Demo convention: frontend uses FAKE_TOKEN_<username> (optionally suffixed by _admin)
  if (!token.startsWith('FAKE_TOKEN_')) {
    return res.status(401).json({ message: 'Unauthorized: invalid token' });
  }

  const raw = token.replace('FAKE_TOKEN_', '');
  const isAdmin = raw.endsWith('_admin');
  const username = isAdmin ? raw.replace(/_admin$/, '') : raw;

  // Very small demo mapping; in a real app this would come from DB / JWT
  const userIdByUsername = {
    admin: 1,
    user1: 2,
  };

  const userId = userIdByUsername[username] || 2; // default to user1 for unknown usernames

  req.user = {
    id: userId,
    username,
    role: isAdmin || username === 'admin' ? 'admin' : 'user',
  };

  next();
};

const requireAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Forbidden: admin role required' });
  }
  next();
};

router.use(authenticate);

// Create a leave request
router.post('/', async (req, res) => {
  try {
    const leaveRequest = await leaveService.createLeave(req.body, req.user.id);
    res.status(201).json(leaveRequest);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all leaves for the authenticated user
router.get('/', async (req, res) => {
  try {
    const leaves = await leaveService.getLeavesByUser(req.user.id);
    res.json(leaves);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: Get all leaves
router.get('/all', requireAdmin, async (req, res) => {
  try {
    const allLeaves = await leaveService.getAllLeaves();
    res.json(allLeaves);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update leave status (approve/refuse) - Admin only
router.patch('/:id/status', requireAdmin, async (req, res) => {
  try {
    const updatedLeave = await leaveService.updateLeaveStatus(req.params.id, req.body.status);
    res.json(updatedLeave);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
