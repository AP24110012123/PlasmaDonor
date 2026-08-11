import Request from '../models/Request.js';
import Hospital from '../models/Hospital.js';
import Donor from '../models/Donor.js';

// @desc    Create a new plasma request
// @route   POST /api/request
// @access  Private (Hospital Only)
const createRequest = async (req, res) => {
  try {
    const {
      patientName,
      bloodGroupRequired,
      location,
      urgencyLevel
    } = req.body;

    const hospital = await Hospital.findOne({ userId: req.user._id });
    if (!hospital) {
      return res.status(403).json({ message: 'Only hospitals can create requests' });
    }

    const request = await Request.create({
      hospitalId: hospital._id,
      patientName,
      bloodGroupRequired,
      location,
      urgencyLevel
    });

    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get logged in hospital's requests
// @route   GET /api/request/hospital
// @access  Private (Hospital Only)
const getHospitalRequests = async (req, res) => {
  try {
    const hospital = await Hospital.findOne({ userId: req.user._id });
    if (!hospital) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const requests = await Request.find({ hospitalId: hospital._id })
                                  .populate('assignedDonor')
                                  .sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get active requests matching donor's profile
// @route   GET /api/request/matching
// @access  Private (Donor Only)
const getMatchingRequests = async (req, res) => {
  try {
    const donor = await Donor.findOne({ userId: req.user._id });
    if (!donor) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Match by blood group, and pending status. Location can also be matched if exact or nearby.
    // For now, let's match blood group exactly, and location as a regex if we want, or just return all matching blood group and pending.
    const requests = await Request.find({
      bloodGroupRequired: donor.bloodGroup,
      requestStatus: 'pending',
      location: { $regex: donor.location, $options: 'i' }
    }).populate('hospitalId').sort({ urgencyLevel: -1, createdAt: -1 });

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { createRequest, getHospitalRequests, getMatchingRequests };
