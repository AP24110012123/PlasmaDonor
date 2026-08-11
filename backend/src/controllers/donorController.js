import Donor from '../models/Donor.js';
import User from '../models/User.js';

// @desc    Get donor profile
// @route   GET /api/donor/profile
// @access  Private (Donor only)
const getDonorProfile = async (req, res) => {
  try {
    const donor = await Donor.findOne({ userId: req.user._id }).populate('userId', 'name email');
    
    if (donor) {
      res.json(donor);
    } else {
      res.status(404).json({ message: 'Donor profile not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update donor availability/profile
// @route   PUT /api/donor/profile
// @access  Private (Donor only)
const updateDonorProfile = async (req, res) => {
  try {
    const donor = await Donor.findOne({ userId: req.user._id });

    if (donor) {
      donor.location = req.body.location || donor.location;
      donor.contactNumber = req.body.contactNumber || donor.contactNumber;
      
      if (req.body.availabilityStatus !== undefined) {
        donor.availabilityStatus = req.body.availabilityStatus;
      }

      if (req.body.lastDonationDate) {
        donor.lastDonationDate = req.body.lastDonationDate;
      }

      const updatedDonor = await donor.save();
      
      // Update User name if provided
      if (req.body.name) {
        const user = await User.findById(req.user._id);
        user.name = req.body.name;
        await user.save();
      }

      res.json(updatedDonor);
    } else {
      res.status(404).json({ message: 'Donor profile not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Search donors
// @route   GET /api/donor/search
// @access  Private (Hospital/Admin)
const searchDonors = async (req, res) => {
  try {
    const { bloodGroup, location } = req.query;

    const query = { availabilityStatus: true };
    
    if (bloodGroup) {
      query.bloodGroup = bloodGroup;
    }

    if (location) {
      // Simple exact match or regex
      query.location = { $regex: location, $options: 'i' };
    }

    const donors = await Donor.find(query).populate('userId', 'name email');

    res.json(donors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { getDonorProfile, updateDonorProfile, searchDonors };
