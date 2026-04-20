const express = require('express');
const membershipController = require('../controllers/membershipController');
const authenticateToken = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', membershipController.getAllMemberships);
router.get('/:id', membershipController.getMembershipById);
router.post('/', authenticateToken, membershipController.createMembership);
router.put('/:id', authenticateToken, membershipController.updateMembership);
router.delete('/:id', authenticateToken, membershipController.deleteMembership);

module.exports = router;
