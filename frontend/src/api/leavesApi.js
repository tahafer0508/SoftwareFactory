import apiClient from './apiClient';

// POST /api/leaves
export async function createLeave({ startDate, endDate, type, reason }) {
  const response = await apiClient.post('/leaves', {
    startDate,
    endDate,
    type,
    reason,
  });
  return response.data;
}

// GET /api/leaves (current user)
export async function getMyLeaves() {
  const response = await apiClient.get('/leaves');
  return response.data;
}

// GET /api/leaves/all (admin)
export async function getAllLeaves() {
  const response = await apiClient.get('/leaves/all');
  return response.data;
}

// PATCH /api/leaves/:id/status (admin)
export async function updateLeaveStatus(id, status) {
  const response = await apiClient.patch(`/leaves/${id}/status`, { status });
  return response.data;
}
