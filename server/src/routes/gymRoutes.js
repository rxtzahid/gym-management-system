const express = require('express');
const gymController = require('../controllers/gymController');
const authenticateToken = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', gymController.getAllGyms);
router.get('/:id', gymController.getGymById);
router.post('/', authenticateToken, gymController.createGym);
router.put('/:id', authenticateToken, gymController.updateGym);
router.delete('/:id', authenticateToken, gymController.deleteGym);

module.exports = router;
