import mongoose, { Schema, Model, Document } from 'mongoose';

export interface IAttendance extends Document {
  studentId: mongoose.Types.ObjectId;
  routeId: mongoose.Types.ObjectId;
  busNumber: string;
  routeName: string;
  studentName: string;
  enrollmentNumber: string;
  scannedAt: Date;
}

const attendanceSchema = new Schema<IAttendance>(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    routeId: {
      type: Schema.Types.ObjectId,
      ref: 'Route',
      required: true,
    },
    busNumber: {
      type: String,
      default: '',
    },
    routeName: {
      type: String,
      required: true,
    },
    studentName: {
      type: String,
      required: true,
    },
    enrollmentNumber: {
      type: String,
      required: true,
    },
    scannedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: false,
  }
);

// TTL index — MongoDB deletes documents 2 days (172800 seconds) after scannedAt
attendanceSchema.index({ scannedAt: 1 }, { expireAfterSeconds: 172800 });

// Compound index for duplicate-scan prevention
attendanceSchema.index({ studentId: 1, routeId: 1, scannedAt: 1 });

const Attendance: Model<IAttendance> =
  mongoose.models.Attendance || mongoose.model<IAttendance>('Attendance', attendanceSchema);

export default Attendance;
