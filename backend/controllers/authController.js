const bcrypt = require('bcryptjs');
const { User } = require('../models');
const { generateToken } = require('../middleware/auth');
const { asyncHandler } = require('../middleware/errorHandler');

const authController = {
  // Register new user
  register: asyncHandler(async (req, res) => {
    const { name, email, password, phone, location } = req.body;

    // Check if user already exists
    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        error: 'User with this email already exists'
      });
    }

    // Hash password
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create user
    const userData = {
      name,
      email,
      phone,
      location,
      password: hashedPassword
    };

    const user = await User.create(userData);
    
    // Generate token
    const token = generateToken(user.id);

    res.status(201).json({
      success: true,
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          location: user.location
        },
        token
      }
    });
  }),

  // Login user
  login: asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findByEmail(email);
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Invalid email or password'
      });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        error: 'Invalid email or password'
      });
    }

    // Generate token
    const token = generateToken(user.id);

    res.json({
      success: true,
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          location: user.location
        },
        token
      }
    });
  }),

  // Get current user profile
  getProfile: asyncHandler(async (req, res) => {
    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    res.json({
      success: true,
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        location: user.location,
        created_at: user.created_at
      }
    });
  }),

  // Update user profile
  updateProfile: asyncHandler(async (req, res) => {
    const { name, phone, location } = req.body;
    
    const updatedUser = await User.update(req.user.id, {
      name: name || req.user.name,
      email: req.user.email, // Keep existing email
      phone,
      location
    });

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    res.json({
      success: true,
      data: {
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        phone: updatedUser.phone,
        location: updatedUser.location
      }
    });
  }),

  // Change password
  changePassword: asyncHandler(async (req, res) => {
    const { currentPassword, newPassword } = req.body;

    // Get user with password
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    // Verify current password
    const isValidPassword = await bcrypt.compare(currentPassword, user.password);
    if (!isValidPassword) {
      return res.status(400).json({
        success: false,
        error: 'Current password is incorrect'
      });
    }

    // Hash new password
    const saltRounds = 12;
    const hashedNewPassword = await bcrypt.hash(newPassword, saltRounds);

    // Update password in database
    await User.updatePassword(req.user.id, hashedNewPassword);

    res.json({
      success: true,
      message: 'Password updated successfully'
    });
  }),

  // Logout (client-side token removal, but we can log the action)
  logout: asyncHandler(async (req, res) => {
    // In a more advanced implementation, you might want to blacklist the token
    // For now, we'll just return success and let the client remove the token
    
    res.json({
      success: true,
      message: 'Logged out successfully'
    });
  }),

  // Refresh token
  refreshToken: asyncHandler(async (req, res) => {
    // This would be called by the refreshToken middleware
    const token = generateToken(req.user.id);

    res.json({
      success: true,
      data: {
        token,
        user: {
          id: req.user.id,
          name: req.user.name,
          email: req.user.email
        }
      }
    });
  })
};

module.exports = authController;
