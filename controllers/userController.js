const User = require('../models/User');

// @desc    Update user profile data
// @route   PUT /api/users/profile
// @access  Private
const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    console.log(req.user._id);  
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const {
      firstName,
      lastName,
      dateOfBirth,
      state,
      district,
      motherName,
      fatherName,
      height,
      weight,
      inbornDiseasesAndNotes,
      maritalStatus,
      bloodGroup,
      gender,
    } = req.body;

    // Check mandatory details
    // Only firstName and lastName are mandatory to mark the profile as complete
    if (!firstName || !lastName) {
      return res.status(400).json({ success: false, message: 'First name and last name are mandatory details.' });
    }

    user.firstName = firstName || user.firstName;
    user.lastName = lastName || user.lastName;
    user.dateOfBirth = dateOfBirth || user.dateOfBirth;
    user.state = state || user.state;
    user.district = district || user.district;
    user.motherName = motherName || user.motherName;
    user.fatherName = fatherName || user.fatherName;
    user.height = height || user.height;
    user.weight = weight || user.weight;
    user.inbornDiseasesAndNotes = inbornDiseasesAndNotes || user.inbornDiseasesAndNotes;
    user.maritalStatus = maritalStatus || user.maritalStatus;
    user.bloodGroup = bloodGroup || user.bloodGroup;
    user.gender = gender || user.gender;

    // Mark profile as complete since mandatory fields are present
    user.isProfileComplete = true;

    const updatedUser = await user.save();

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        _id: updatedUser._id,
        email: updatedUser.email,
        firstName: updatedUser.firstName,
        lastName: updatedUser.lastName,
        isProfileComplete: updatedUser.isProfileComplete,
      },
      profile: updatedUser,
    });
  } catch (error) {
    // console.log(error);
    res.status(500).json({
      success: false,
      message: error.message,
      error: error.stack,
    });
  }
};

// @desc    Get logged-in user details
// @route   GET /api/users/me
// @access  Private
const getMe = async (req, res) => {
  try {
    // req.user is set by the protect middleware, with password excluded
    if (!req.user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.status(200).json({
      success: true,
      user: req.user,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  updateProfile,
  getMe,
};
