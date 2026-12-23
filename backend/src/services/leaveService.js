const db = require('../db');

const createLeave = async (leaveData, userId) => {
  const { startDate, endDate, type, reason } = leaveData;
  if (!startDate || !endDate || !type) {
    throw new Error('startDate, endDate, and type are required');
  }
  const result = await db.query(
    `INSERT INTO leaves (user_id, start_date, end_date, type, reason, status)
     VALUES ($1, $2, $3, $4, $5, 'pending') RETURNING *`,
    [userId, startDate, endDate, type, reason || null]
  );
  return result.rows[0];
};

const getLeavesByUser = async (userId) => {
  const result = await db.query(
    'SELECT * FROM leaves WHERE user_id = $1 ORDER BY start_date DESC',
    [userId]
  );
  return result.rows;
};

const getAllLeaves = async () => {
  const result = await db.query('SELECT * FROM leaves ORDER BY start_date DESC');
  return result.rows;
};

const updateLeaveStatus = async (leaveId, status) => {
  if (!['approved', 'refused', 'pending'].includes(status)) {
    throw new Error('Invalid status');
  }
  const result = await db.query(
    'UPDATE leaves SET status = $1 WHERE id = $2 RETURNING *',
    [status, leaveId]
  );
  if (result.rows.length === 0) {
    throw new Error('Leave request not found');
  }
  return result.rows[0];
};

module.exports = {
  createLeave,
  getLeavesByUser,
  getAllLeaves,
  updateLeaveStatus,
};
