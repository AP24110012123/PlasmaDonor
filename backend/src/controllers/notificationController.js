import Notification from '../models/Notification.js';

// @desc    Create a new plasma request notification
// @route   POST /api/notifications/request-plasma
// @access  Private (Logged in users/donors)
const createNotification = async (req, res) => {
  try {
    const {
      patientName,
      bloodGroup,
      unitsRequired,
      hospitalName,
      hospitalLocation,
      urgency,
      contactNumber,
      message,
    } = req.body;

    const notification = await Notification.create({
      patientName,
      bloodGroup,
      unitsRequired,
      hospitalName,
      hospitalLocation,
      urgency,
      contactNumber,
      message,
      createdBy: req.user._id,
    });

    res.status(201).json(notification);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's notifications
// @route   GET /api/notifications/user
// @access  Private
const getUserNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ createdBy: req.user._id })
      .sort({ createdAt: -1 });
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all notifications
// @route   GET /api/admin/notifications
// @access  Private (Admin)
const getAdminNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({})
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update notification status
// @route   PUT /api/admin/notifications/:id
// @access  Private (Admin)
const updateNotificationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    if (!['pending', 'approved', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const notification = await Notification.findById(req.params.id);

    if (notification) {
      notification.status = status;
      const updatedNotification = await notification.save();
      res.json(updatedNotification);
    } else {
      res.status(404).json({ message: 'Notification not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete notification
// @route   DELETE /api/admin/notifications/:id
// @access  Private (Admin)
const deleteNotification = async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id);

    if (notification) {
      await Notification.deleteOne({ _id: notification._id });
      res.json({ message: 'Notification removed' });
    } else {
      res.status(404).json({ message: 'Notification not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export {
  createNotification,
  getUserNotifications,
  getAdminNotifications,
  updateNotificationStatus,
  deleteNotification
};
