const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const {
  createRequest,
  listRequests,
  getRequestById,
  approveAndIssue,
  rejectRequest
} = require('../controllers/request.controller');

const router = express.Router();

// POST /requests
router.post('/', authMiddleware, createRequest);

// GET /requests
router.get('/', authMiddleware, listRequests);

// GET /requests/:id
router.get('/:id', authMiddleware, getRequestById);

// PUT /requests/:id/approve
router.put('/:id/approve', authMiddleware, approveAndIssue);

// PUT /requests/:id/reject
router.put('/:id/reject', authMiddleware, rejectRequest);

module.exports = router;


