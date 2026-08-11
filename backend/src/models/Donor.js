import mongoose from 'mongoose';

const donorSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
      unique: true,
    },
    bloodGroup: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    contactNumber: {
      type: String,
      required: true,
    },
    availabilityStatus: {
      type: Boolean,
      default: true,
    },
    lastDonationDate: {
      type: Date,
    },
    medicalHistory: {
      type: String,
      default: 'None',
    }
  },
  {
    timestamps: true,
  }
);

const Donor = mongoose.model('Donor', donorSchema);

export default Donor;
