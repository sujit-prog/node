const express = require('express');
const {
  registerUser,
  authUser,
  getUserDetails
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', registerUser);

router.post('/login', authUser);


router.get('/user', protect, getUserDetails);

module.exports = router;
