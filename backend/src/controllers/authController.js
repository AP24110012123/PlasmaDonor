import User from '../models/User.js';
import Donor from '../models/Donor.js';
import Hospital from '../models/Hospital.js';
import generateToken from '../utils/generateToken.js';

// @desc    Register a new user (Donor or Hospital)
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
  try {
    const { name, email, password, role, ...roleSpecificData } = req.body;

    // role must be 'donor' or 'hospital'
    if (role !== 'donor' && role !== 'hospital') {
      return res.status(400).json({ message: 'Invalid role specified' });
    }

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
      name,
      email,
      password,
      role,
    });

    if (user) {
      // Create associated profile
      if (role === 'donor') {
        await Donor.create({
          userId: user._id,
          bloodGroup: roleSpecificData.bloodGroup,
          location: roleSpecificData.location,
          contactNumber: roleSpecificData.contactNumber,
        });
      } else if (role === 'hospital') {
        await Hospital.create({
          userId: user._id,
          hospitalName: roleSpecificData.hospitalName || name,
          location: roleSpecificData.location,
          contactDetails: roleSpecificData.contactNumber,
        });
      }

      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      if (user.isBlocked) {
        return res.status(403).json({ message: 'User account is blocked' });
      }

      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { registerUser, loginUser };
