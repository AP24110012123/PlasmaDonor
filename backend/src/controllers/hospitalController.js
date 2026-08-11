import Hospital from '../models/Hospital.js';
import User from '../models/User.js';

// @desc    Get hospital profile
// @route   GET /api/hospital/profile
// @access  Private (Hospital only)
const getHospitalProfile = async (req, res) => {
  try {
    const hospital = await Hospital.findOne({ userId: req.user._id }).populate('userId', 'name email');
    
    if (hospital) {
      res.json(hospital);
    } else {
      res.status(404).json({ message: 'Hospital profile not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update hospital profile
// @route   PUT /api/hospital/profile
// @access  Private (Hospital only)
const updateHospitalProfile = async (req, res) => {
  try {
    const hospital = await Hospital.findOne({ userId: req.user._id });

    if (hospital) {
      hospital.hospitalName = req.body.hospitalName || hospital.hospitalName;
      hospital.location = req.body.location || hospital.location;
      hospital.contactDetails = req.body.contactDetails || hospital.contactDetails;
      
      const updatedHospital = await hospital.save();
      
      // Update User name if provided
      if (req.body.name) {
        const user = await User.findById(req.user._id);
        user.name = req.body.name;
        await user.save();
      }

      res.json(updatedHospital);
    } else {
      res.status(404).json({ message: 'Hospital profile not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { getHospitalProfile, updateHospitalProfile };
