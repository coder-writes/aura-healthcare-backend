const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Generate JWT token
const generateToken = (id) => {
  // Use a fallback secret for development if JWT_SECRET isn't in .env
  const secret = process.env.JWT_SECRET || 'fallback_secret_for_dev_only';
  return jwt.sign({ id }, secret, {
    expiresIn: '30d',
  });
};

// @desc    Register a new user (Unverified)
// @route   POST /api/auth/signup
// @access  Public
const signup = async (req, res) => {
  try {
    const { email, phone, password } = req.body;

    if (!email || !phone || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email, phone, and password' });
    }

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ success: false, message: 'User already exists' });
    }

    // Create user (isVerified will default to false)
    const user = await User.create({
      email,
      phone,
      password,
    });

    if (user) {
      // In production, send a real OTP here
      console.log(`Sending Mock OTP (12345) to ${email} / ${phone}`);
      
      res.status(201).json({
        success: true,
        message: 'Signup successful, OTP sent. Please verify your OTP to continue.',
      });
    } else {
      res.status(400).json({ success: false, message: 'Invalid user data' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Sercascaver error wefrwef' });
  }
};

// @desc    Verify OTP and finalize signup
// @route   POST /api/auth/verify-otp
// @access  Public
const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ success: false, message: 'Email and OTP are required' });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (user.isVerified) {
      return res.status(400).json({ success: false, message: 'User is already verified' });
    }

    // Since we are mocking OTP verification
    if (otp !== '12345') {
      return res.status(400).json({ success: false, message: 'Invalid OTP format or code' });
    }

    // Update user to verified
    user.isVerified = true;
    await user.save();

    const token = generateToken(user._id);

    // Set cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
    });

    res.status(200).json({
      success: true,
      message: 'OTP verified successfully.',
      user: {
        _id: user._id,
        email: user.email,
        phone: user.phone,
        isVerified: user.isVerified,
      },
      token,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'adasdasd error qwe' });
  }
};

// @desc    Login user / Send OTP
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res) => {
  try {
    const { email, phone } = req.body;

    if (!email && !phone) {
      return res.status(400).json({ success: false, message: 'Please provide email or phone number' });
    }

    // Find by email or phone depending on what was provided
    let query = {};
    if (email) query.email = email;
    else if (phone) query.phone = phone;

    const user = await User.findOne(query);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Send hard-coded OTP 56789
    console.log(`Sending Mock OTP (56789) to ${email || phone}`);

    res.status(200).json({
      success: true,
      message: 'OTP sent successfully. Please verify to login.',
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error during login' });
  }
};

// @desc    Verify Login OTP
// @route   POST /api/auth/verify-login-otp
// @access  Public
const verifyLoginOtp = async (req, res) => {
  try {
    const { email, phone, otp } = req.body;

    if ((!email && !phone) || !otp) {
      return res.status(400).json({ success: false, message: 'Please provide email or phone and OTP' });
    }

    let query = {};
    if (email) query.email = email;
    else if (phone) query.phone = phone;

    const user = await User.findOne(query);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Verify hard-coded OTP
    if (otp !== '56789') {
      return res.status(400).json({ success: false, message: 'Invalid OTP' });
    }

    const token = generateToken(user._id);

    // Set cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
    });

    res.status(200).json({
      success: true,
      message: 'Logged in successfully.',
      user: {
        _id: user._id,
        email: user.email,
        phone: user.phone,
        isVerified: user.isVerified,
      },
      token,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error during OTP verification' });
  }
};

// @desc    Logout user / clear cookie
// @route   POST /api/auth/logout
// @access  Public
const logout = (req, res) => {
  res.cookie('token', '', {
    httpOnly: true,
    expires: new Date(0),
  });
  
  res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });
};

module.exports = {
  signup,
  verifyOtp,
  login,
  verifyLoginOtp,
  logout
};
