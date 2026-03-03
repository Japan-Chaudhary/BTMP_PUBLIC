import mongoose, { Schema, Model } from 'mongoose';

export interface IStudent extends mongoose.Document {
  userId: mongoose.Types.ObjectId;
  firstName: string;
  lastName: string;
  enrollmentNumber: string;
  mobileNumber: string;
  city: string;
  department?: string;
  academicYear?: string;
  dateOfBirth?: Date;
  address?: string;
  profileImageUrl?: string;
  emailAlerts?: boolean;
  darkMode?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const studentSchema = new Schema<IStudent>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    enrollmentNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    mobileNumber: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      required: true,
      trim: true,
    },
    department: String,
    academicYear: String,
    dateOfBirth: Date,
    address: String,
    profileImageUrl: String,
    emailAlerts: { type: Boolean, default: true },
    darkMode: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  }
);

const Student: Model<IStudent> =
  mongoose.models.Student || mongoose.model<IStudent>('Student', studentSchema);

export default Student;