import User from '../models/User.js';
import Donor from '../models/Donor.js';
import Hospital from '../models/Hospital.js';
import Request from '../models/Request.js';

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
const getUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (user) {
      if (user.role === 'admin') {
        return res.status(400).json({ message: 'Cannot delete admin user' });
      }
      await User.deleteOne({ _id: user._id });
      // Also delete associated donor/hospital if exists
      if (user.role === 'donor') {
        await Donor.deleteOne({ userId: user._id });
      } else if (user.role === 'hospital') {
        await Hospital.deleteOne({ userId: user._id });
      }
      
      res.json({ message: 'User removed' });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Block or Unblock user
// @route   PUT /api/admin/users/:id/block
// @access  Private/Admin
const blockUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (user) {
      if (user.role === 'admin') {
        return res.status(400).json({ message: 'Cannot block admin user' });
      }
      user.isBlocked = !user.isBlocked;
      await user.save();
      res.json({ message: `User ${user.isBlocked ? 'blocked' : 'unblocked'}` });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all donors
// @route   GET /api/admin/donors
// @access  Private/Admin
const getDonors = async (req, res) => {
  try {
    const donors = await Donor.find({}).populate('userId', 'name email isBlocked');
    res.json(donors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all hospitals
// @route   GET /api/admin/hospitals
// @access  Private/Admin
const getHospitals = async (req, res) => {
  try {
    const hospitals = await Hospital.find({}).populate('userId', 'name email isBlocked');
    res.json(hospitals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all plasma requests
// @route   GET /api/admin/requests
// @access  Private/Admin
const getRequests = async (req, res) => {
  try {
    const requests = await Request.find({})
      .populate('hospitalId')
      .populate('assignedDonor');
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export {
  getUsers,
  deleteUser,
  blockUser,
  getDonors,
  getHospitals,
  getRequests,
};
