const express = require('express');
const router  = express.Router();
const { getAllPapers, getPaperById } = require('../controllers/papersController');

router.get('/',    getAllPapers);
router.get('/:id', getPaperById);

module.exports = router;