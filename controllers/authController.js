const User = require('../models/User');
const generateToken = require('../utils/generateToken');

const registerUser = async (req, res, next) => {
  try {
    const { email, password, firstName, lastName } = req.body;

    if (!email || !password || !firstName || !lastName) {
      res.status(400);
      return res.json({ message: 'Please add all fields' });
    }

   
    const userExists = await User.findOne({ email });

    if (userExists) {
      res.status(400);
      return res.json({ message: 'User already exists' });
    }

    const user = await User.create({
      email,
      password,
      firstName,
      lastName
    });

    if (user) {
      return res
        .status(201)
        .json({ message: 'User registered successfully' });
    } else {
      res.status(400);
      return res.json({ message: 'Invalid user data' });
    }
  } catch (error) {
    next(error);
  }
};


const authUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

   
    if (!email || !password) {
      res.status(400);
      return res.json({ message: 'Please provide email and password' });
    }

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      return res.json({
        token: generateToken(user._id)
      });
    } else {
      res.status(401);
      return res.json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    next(error);
  }
};


const getUserDetails = async (req, res, next) => {
  try {
    
    if (!req.user) {
      res.status(401);
      return res.json({ message: 'Not authorized' });
    }

    const { email, firstName, lastName } = req.user;

    return res.json({
      email,
      firstName,
      lastName
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerUser,
  authUser,
  getUserDetails
};
