import mongoose from 'mongoose';

const requestSchema = new mongoose.Schema(
  {
    hospitalId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Hospital',
    },
    patientName: {
      type: String,
      required: true,
    },
    bloodGroupRequired: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    urgencyLevel: {
      type: String,
      enum: ['normal', 'urgent', 'critical'],
      default: 'normal',
    },
    requestStatus: {
      type: String,
      enum: ['pending', 'approved', 'fulfilled', 'rejected'],
      default: 'pending',
    },
    assignedDonor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Donor',
    }
  },
  {
    timestamps: true,
  }
);

const Request = mongoose.model('Request', requestSchema);

export default Request;
