const express = require('express');
const router  = express.Router();
const auth    = require('../middleware/authMiddleware');
const {
  createPaper,
  createQuestion,
  updateQuestion,
  deleteQuestion,
  getDashboardStats,
} = require('../controllers/adminController');

router.use(auth);

router.get('/stats',              getDashboardStats);
router.post('/papers',            createPaper);
router.post('/questions',         createQuestion);
router.put('/questions/:id',      updateQuestion);
router.delete('/questions/:id',   deleteQuestion);

module.exports = router;